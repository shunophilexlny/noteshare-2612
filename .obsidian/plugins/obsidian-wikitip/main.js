const { Plugin, MarkdownRenderChild, MarkdownRenderer, Component, TFile } = require('obsidian');

// Edit these and reload the plugin. No build step or dependencies required.
const OPTIONS = {
  debug: false,        // Log skipped annotations in the developer console.
  autoSave: true,      // Flush pending editor edits when the Reading view shows their render.
  modifier: 'Control', // 'Control' or 'Meta' (Command on macOS)
  hideDelay: 114,      // Time to move from the link into the panel.
  panelGap: 8,         // Gap from the link in pixels.
  showDelay: 24,       // Tooltip delay in milliseconds; Page Preview has its own timing.
};

// The parser and the DOM association both work on "\n"-separated text; the
// Reading renderer may keep CRLF, and section info may normalize differently.
function normalizeSource(text) {
  return String(text ?? '').replace(/\r\n?/g, '\n');
}

// Lines that start a new Markdown block and therefore cannot be a lazy
// continuation of a preceding blockquote paragraph. Conservative on purpose:
// only constructs that can actually interrupt a paragraph count.
function startsBlockBoundary(text) {
  return /^ {0,3}(?:#{1,6}(?:[ \t]|$)|`{3,}|~{3,}|1[.)][ \t]|[-*+][ \t]|(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$)/.test(text);
}

// Keep line numbers and UTF-16 offsets in the original source, including CRLF.
function parseWikiTips(source) {
  const lines = [];
  for (const match of source.matchAll(/([^\r\n]*)(\r\n|\n|\r|$)/g)) {
    lines.push({ text: match[1], start: match.index });
  }
  const definitions = new Map();
  const duplicateIds = new Set();
  const annotations = [];
  const mordAnnotations = [];
  const links = [];
  const errors = [];
  const chunks = [];
  // Exclude comment ranges conservatively, including multiline comments.
  const comments = [...source.matchAll(/<!--[\s\S]*?(?:-->|$)|%%[\s\S]*?(?:%%|$)/g)];
  const isCommented = (start, end) => comments.some(comment =>
    comment.index < end && comment.index + comment[0].length > start);
  let chunkStart = 0;
  let fence = null;
  let frontmatter = /^\uFEFF?---[ \t]*$/.test(lines[0].text);

  function endChunk(end) {
    if (chunkStart < end) chunks.push([chunkStart, end]);
    chunkStart = end + 1;
  }

  // Collect ordinary source runs and dedicated definition blockquotes separately.
  for (let index = 0; index < lines.length; index++) {
    const { text } = lines[index];
    if (frontmatter) {
      if (index > 0 && /^(?:---|\.\.\.)[ \t]*$/.test(text)) frontmatter = false;
      endChunk(index);
      continue;
    }
    const delimiter = /^ {0,3}(\x60{3,}|~{3,})(.*)$/.exec(text);
    if (fence || delimiter) {
      if (!fence) fence = delimiter[1];
      else if (delimiter?.[1][0] === fence[0] && delimiter[1].length >= fence.length &&
        !delimiter[2].trim()) fence = null;
      endChunk(index);
      continue;
    }
    if (!text.trim() || /^(?: {4}|\t| {0,3}\[\^[^\]]+\]:)/.test(text)) {
      endChunk(index);
      continue;
    }
    if (!/^ {0,3}>/.test(text)) continue;
    endChunk(index);
    const start = index;
    const header = /^ {0,3}>[ \t]+\*([A-Za-z][A-Za-z0-9_-]*)\*:[ \t]*$/.exec(text);
    while (/^ {0,3}>/.test(lines[index + 1]?.text ?? '')) index++;
    chunkStart = index + 1;

    // A dedicated definition blockquote starts its own rendered block in
    // Obsidian even when it directly follows a heading or prose, so only the
    // body end matters: an adjacent unquoted paragraph could be a lazy
    // continuation of the blockquote, but a clear block boundary cannot.
    if (!header || isCommented(lines[start].start, lines[start].start + text.length) ||
      (lines[index + 1]?.text.trim() && !startsBlockBoundary(lines[index + 1].text))) continue;
    const id = header[1];
    const markdown = lines.slice(start + 1, index + 1)
      .map(line => line.text.replace(/^ {0,3}> ?/, '')).join('\n');
    const position = { start: lines[start].start, end: lines[index].start + lines[index].text.length,
      lineStart: start, lineEnd: index };
    if (definitions.has(id) || duplicateIds.has(id)) {
      definitions.delete(id);
      duplicateIds.add(id);
      errors.push({ ...position, reason: 'duplicate definition', id });
    } else {
      // Retain even an empty definition until duplicate detection has finished.
      definitions.set(id, { ...position, id, markdown });
      if (!markdown.trim()) errors.push({ ...position, reason: 'empty definition', id });
    }
  }
  endChunk(lines.length);

  for (const [id, def] of definitions) {
    if (!def.markdown.trim()) definitions.delete(id);
  }

  // Ranges that cannot carry the target of a non-wikilink annotation:
  // embeds are skipped by the link pass, and a marker directly after a comment
  // or an embed is not appended to a rendered Mord.
  const commentEnds = new Set(comments.map(comment => comment.index + comment[0].length));
  const excludedEnds = new Set();
  let lastAnnotationEnd = -1;

  for (const [first, end] of chunks) {
    const offset = lines[first].start;
    const limit = lines[end]?.start ?? source.length;
    const chunk = source.slice(offset, limit);
    const tokens = /\\[^\r\n]|\x60+|\[\[([^\[\]\r\n]+)\]\]|\^\[>/g;
    let line = first;
    for (let match; (match = tokens.exec(chunk));) {
      if (match[0][0] === '\x60') {
        // A closing code span needs exactly the same backtick run length.
        const runs = /\x60+/g;
        runs.lastIndex = tokens.lastIndex;
        for (let close; (close = runs.exec(chunk));) {
          if (close[0].length !== match[0].length) continue;
          tokens.lastIndex = runs.lastIndex;
          break;
        }
        continue;
      }
      if (match[0] === '^[>') {
        // Non-wikilink annotation: appended to any rendered inline Mord. The
        // target span is resolved from the rendered DOM; the parser only keeps
        // the marker position, payload and (for block annotations) the id.
        const start = offset + match.index;
        if (isCommented(start, start + 3)) continue;
        while (line + 1 < end && lines[line + 1].start <= start) line++;
        const marker = /^\^\[>([^\[\]\r\n]*)\]/.exec(chunk.slice(match.index));
        if (!marker) {
          tokens.lastIndex = lines[line].start + lines[line].text.length - offset;
          errors.push({ start, end: offset + tokens.lastIndex, lineStart: line, lineEnd: line,
            reason: 'invalid annotation', kind: 'mord' });
          continue;
        }
        tokens.lastIndex = match.index + marker[0].length;
        const payload = marker[1];
        const position = { start, end: offset + tokens.lastIndex, lineStart: line, lineEnd: line };
        if (start === lastAnnotationEnd) {
          errors.push({ ...position, reason: 'chained annotation', kind: 'mord' });
          continue;
        }
        const previous = start > 0 ? source[start - 1] : '';
        // No character before the marker means no Mord at all (not even the
        // "none of Word" whitespace form): there is nothing for it to apply to.
        if (!previous) continue;
        // The marker directly follows whitespace: the annotation applies to the
        // whitespace run itself ("none of Word" Mord). It has no visible text,
        // so the DOM pass renders it as a dotted-underline "?".
        const space = /\s/.test(previous);
        if (commentEnds.has(start) || excludedEnds.has(start)) continue;
        const isBlock = payload.startsWith('#');
        const id = isBlock ? payload.slice(1) : null;
        if (!payload.trim() || (isBlock && !/^[A-Za-z][A-Za-z0-9_-]*$/.test(id))) {
          errors.push({ ...position, reason: 'invalid annotation', id, kind: 'mord' });
          continue;
        }
        const annotation = { ...position, kind: 'mord', id, space,
          type: isBlock ? 'block' : 'inline',
          markdown: isBlock ? definitions.get(id)?.markdown ?? null : payload };
        if (annotation.markdown === null) {
          errors.push({ ...position, reason: 'unresolved definition', id, kind: 'mord' });
        }
        mordAnnotations.push(annotation);
        lastAnnotationEnd = annotation.end;
        continue;
      }
      if (!match[1]) continue;
      const start = offset + match.index;
      // Comments only hide their own range; the rest of the chunk stays live.
      if (isCommented(start, start + match[0].length)) continue;
      while (line + 1 < end && lines[line + 1].start <= start) line++;
      if (chunk[match.index - 1] === '!' || chunk[match.index - 1] === '[') {
        excludedEnds.add(offset + tokens.lastIndex);
        continue;
      }
      const link = { targetText: match[1], start, lineStart: line };
      links.push(link);

      const suffix = chunk.slice(tokens.lastIndex, lines[line].start + lines[line].text.length - offset);
      if (!suffix.startsWith('^[>')) continue;
      const marker = /^\^\[>([^\[\]\r\n]*)\]/.exec(suffix);
      if (!marker) {
        // Don't interpret nested wikilinks inside a malformed marker as tips.
        tokens.lastIndex = lines[line].start + lines[line].text.length - offset;
        errors.push({ ...link, reason: 'invalid annotation' });
        continue;
      }
      tokens.lastIndex += marker[0].length;
      const payload = marker[1];
      const position = { ...link, end: offset + tokens.lastIndex, lineEnd: line };
      const isBlock = payload.startsWith('#');
      const id = isBlock ? payload.slice(1) : null;
      if (!payload.trim() || (isBlock && !/^[A-Za-z][A-Za-z0-9_-]*$/.test(id))) {
        errors.push({ ...position, reason: 'invalid annotation', id });
        continue;
      }
      const annotation = { ...position, id, type: isBlock ? 'block' : 'inline',
        markdown: isBlock ? definitions.get(id)?.markdown ?? null : payload };
      if (annotation.markdown === null) {
        errors.push({ ...position, reason: 'unresolved definition', id });
      }
      annotations.push(annotation);
      link.annotation = annotation;
      lastAnnotationEnd = annotation.end;
    }
  }
  return { links, annotations, mordAnnotations, definitions, errors };
}

function matchesRenderedLink(link, targetText) {
  const aliasStart = targetText.indexOf('|');
  const target = (aliasStart === -1 ? targetText : targetText.slice(0, aliasStart)).trim();
  const href = link.getAttribute('data-href') ?? link.getAttribute('href');
  return href === target &&
    (aliasStart === -1 || link.textContent === targetText.slice(aliasStart + 1).trim());
}

function adjacentFootnote(link) {
  let next = link.nextSibling;
  while (next?.nodeType === 3 && !next.textContent.trim()) next = next.nextSibling;
  // Shape observed in Obsidian 1.15; see DOCS/AGENTS_NOTE/V2_FOOTNOTE_DOM_NOTES.md.
  if (!next?.matches?.('sup.footnote-ref') || next.childElementCount !== 1) return null;
  const anchor = next.firstElementChild;
  return anchor.matches('a.footnote-link[href^="#fn-"]') ? anchor : null;
}

// Footnote DOM helpers. The observed Obsidian 1.15 Reading-view shape is
// recorded in DOCS/AGENTS_NOTE/V2_FOOTNOTE_DOM_NOTES.md. A rendered marker is
// `<a class="internal-link" href="#Target">…</a><sup class="footnote-ref"
// id="fnref-N-x"><a class="footnote-link" href="#fn-N-x">[N]</a></sup>`, and the
// matching list entry is `<li id="fn-N-x">…<a class="footnote-backref"
// href="#fnref-N-x">↩︎</a></li>` inside `section.footnotes`.
function childIndex(node) {
  let index = 0;
  for (let current = node.parentNode?.firstChild; current; current = current.nextSibling) {
    if (current === node) return index;
    index++;
  }
  return -1;
}

function inPreview(node, root) {
  return node?.closest?.('.markdown-preview-view') === root &&
    !node.closest('.internal-embed, .popover');
}

function verifiedFootnoteEntry(root, refSup, anchor) {
  const href = anchor.getAttribute('href') ?? '';
  if (!/^#fn-/.test(href)) return { reason: 'unexpected native footnote target' };
  const refId = refSup.id;
  if (!refId) return { reason: 'native footnote reference has no id' };
  const targetId = href.slice(1);
  const entries = [...root.querySelectorAll('.footnotes li[id]')].filter(node =>
    node.id === targetId && inPreview(node, root));
  if (entries.length !== 1) return { reason: 'native footnote entry is unavailable or not unique' };
  const entry = entries[0];
  const backlinks = [...entry.querySelectorAll('a.footnote-backref')];
  if (backlinks.length !== 1 || backlinks[0].getAttribute('href') !== '#' + refId) {
    return { reason: 'native footnote backlink mismatch' };
  }
  const refs = [...root.querySelectorAll('sup.footnote-ref')].filter(node => {
    const link = node.querySelector('a.footnote-link');
    return link?.getAttribute('href') === href && inPreview(node, root);
  });
  if (refs.length !== 1 || refs[0] !== refSup) return { reason: 'native footnote reference is not unique' };
  return { entry };
}

// Remove the pair only after both nodes were verified, and keep an anchor to
// put each node back when the render is torn down. Restoring several pairs in
// one parent must not depend on the order the cleanups run (index insertion
// shifts once an earlier sibling is restored), so the original neighbour is
// used first and the saved index only as a fallback.
function detachFootnotePair(refSup, entry) {
  const refParent = refSup.parentNode;
  const refNext = refSup.nextSibling;
  const refPrev = refSup.previousSibling;
  const refIndex = childIndex(refSup);
  const entryParent = entry.parentNode;
  const entryNext = entry.nextSibling;
  const entryPrev = entry.previousSibling;
  const entryIndex = childIndex(entry);
  refSup.remove();
  entry.remove();
  const restoreNode = (node, parent, next, prev, index) => {
    if (node.isConnected || !parent) return;
    if (next?.parentNode === parent) parent.insertBefore(node, next);
    else if (prev?.parentNode === parent) parent.insertBefore(node, prev.nextSibling);
    else parent.insertBefore(node, parent.childNodes[index] ?? null);
  };
  return () => {
    restoreNode(refSup, refParent, refNext, refPrev, refIndex);
    restoreNode(entry, entryParent, entryNext, entryPrev, entryIndex);
  };
}

// ---- Non-wikilink annotation targets (V3) --------------------------------
// The rendered "Mord" directly before an annotation's native footnote
// reference. An inline element is used as-is; a text node contributes its
// trailing word, which is wrapped in a span so the dashed underline can be
// drawn. Headings, embeds, callouts, popovers, code blocks and the footnote
// area itself are intentionally out of scope (fail safe: native rendering).
const MORD_SKIP_SELECTOR =
  '.internal-embed, .popover, .callout, .footnotes, .wikitip-popup, h1, h2, h3, h4, h5, h6, pre';

function mordTargetBefore(sup) {
  let previous = sup.previousSibling;
  if (!previous) return null;
  if (previous.nodeType === 3) {
    const match = /(?:\S+)$/u.exec(previous.textContent);
    if (!match) return null;
    if (previous.parentElement?.closest(MORD_SKIP_SELECTOR)) return null;
    return { type: 'text', node: previous, index: match.index, text: match[0] };
  }
  if (previous.nodeType !== 1) return null;
  if (previous.matches('sup.footnote-ref')) return null; // chained annotation
  if (previous.matches('a.internal-link')) return null; // the wikilink syntax owns these
  if (!previous.textContent.trim()) return null; // line breaks, empty inline wrappers
  if (previous.closest(MORD_SKIP_SELECTOR)) return null;
  const view = previous.ownerDocument?.defaultView;
  const style = view?.getComputedStyle?.(previous);
  if (!style || !style.display.startsWith('inline')) return null;
  return { type: 'element', el: previous };
}

// "None of Word" Mord: the annotation applies to a whitespace run, so the
// rendered inline target is the start of the block's content, a line break, or
// a text node ending in whitespace. The native reference sits right after it.
function spaceMordTarget(sup) {
  const parent = sup?.parentElement;
  if (!parent || parent.closest(MORD_SKIP_SELECTOR)) return null;
  const previous = sup.previousSibling;
  if (!previous) return { type: 'space' };
  if (previous.nodeType === 1 && previous.matches('br')) return { type: 'space' };
  if (previous.nodeType === 3 && /\s$/.test(previous.textContent)) return { type: 'space' };
  return null;
}

// The whitespace Mord has no text to decorate; render a "?" where the native
// reference was, so the tip has a visible, hoverable target. When the marker
// was directly followed by text (no whitespace), add the missing word gap so
// the "?" reads as its own token instead of gluing onto the next word.
function insertSpaceMord(sup) {
  const document = sup.ownerDocument;
  const marker = document.createElement('span');
  marker.className = 'wikitip-mord wikitip-space';
  marker.textContent = '?';
  const next = sup.nextSibling;
  const needsGap = !!next && (next.nodeType === 1
    ? !next.matches('br, sup.footnote-ref')
    : next.nodeType === 3 && /^[\p{L}\p{N}]/u.test(next.textContent));
  sup.parentNode.insertBefore(marker, sup);
  const gap = needsGap ? document.createTextNode(' ') : null;
  if (gap) sup.parentNode.insertBefore(gap, sup);
  return { marker, gap };
}

// A Mord without underline formatting gets only our dashed underline (drawn
// where the old solid line used to be); a target that already draws an
// underline keeps it and gains the dashed line below it.
function hasUnderlineFormatting(node) {
  const view = node?.ownerDocument?.defaultView ?? null;
  let current = node?.nodeType === 1 ? node : node?.parentElement;
  for (; current; current = current.parentElement) {
    if (current.matches?.('u, ins')) return true;
    const style = view?.getComputedStyle?.(current);
    if (style && /underline/.test(style.textDecorationLine)) return true;
    if (style && parseFloat(style.borderBottomWidth) > 0 && style.borderBottomStyle !== 'none') return true;
    if (current.matches?.('p, li, blockquote, div, section, td, th')) break;
  }
  return false;
}

function mordTitleText(el) {
  const latex = el.querySelector?.('[data-latex]')?.getAttribute('data-latex');
  return (latex ?? el.textContent ?? '').replace(/\s+/g, ' ').trim();
}

// The rendered element kind drives the per-Mord appearance hooks
// (wikitip-kind-<kind>) so a CSS snippet can restyle one Mord form at a time.
function mordKindOf(el) {
  if (!el || el.nodeType !== 1) return 'text';
  if (el.matches('mark')) return 'highlight';
  if (el.matches('code')) return 'code';
  if (el.matches('.math, mjx-container')) return 'math';
  if (el.matches('s, del, strike')) return 'strike';
  if (el.matches('a.external-link')) return 'link';
  if (el.matches('u, ins')) return 'underline';
  if (el.matches('strong, b')) return 'bold';
  if (el.matches('em, i')) return 'italic';
  return 'html';
}

// The info panel title shows the target as it appears in the note (including
// its Markdown decoration) instead of a plain-text copy. Plugin state classes,
// ids and link navigation are stripped so the title is inert and does not get
// the tip underline/cursor.
function cloneTitleElement(link) {
  const clone = link.cloneNode(true);
  for (const node of [clone, ...clone.querySelectorAll('*')]) {
    if (node.nodeType !== 1) continue;
    for (const cls of [...node.classList]) {
      if (cls.startsWith('wikitip-')) node.classList.remove(cls);
    }
    node.removeAttribute('id');
  }
  if (clone.matches('a')) {
    for (const attr of ['href', 'data-href', 'target', 'rel']) clone.removeAttribute(attr);
  }
  clone.classList.add('wikitip-title-element');
  return clone;
}

function wrapTrailingWord(target) {
  const document = target.node.ownerDocument;
  const range = document.createRange();
  range.setStart(target.node, target.index);
  range.setEnd(target.node, target.index + target.text.length);
  const span = document.createElement('span');
  span.className = 'wikitip-mord';
  range.surroundContents(span);
  return span;
}

// A struck-through element cannot carry our dashed underline itself: setting a
// text decoration on it would replace its own line-through. Decorate a wrapper
// around the element instead, so its Markdown decoration stays untouched.
function wrapMordElement(element) {
  const document = element.ownerDocument;
  const span = document.createElement('span');
  span.className = 'wikitip-mord';
  element.parentNode.insertBefore(span, element);
  span.appendChild(element);
  return span;
}

function unwrapMordSpan(span) {
  const parent = span.parentNode;
  if (!parent) return;
  while (span.firstChild) parent.insertBefore(span.firstChild, span);
  parent.removeChild(span);
  parent.normalize?.();
}

// Keep genuine footnote references numbered in visible order, matching the
// automatic <ol> numbering of the entries. IDs and hrefs are never rewritten.
function renumberFootnotes(root) {
  const refs = [...root.querySelectorAll('sup.footnote-ref')].filter(node =>
    inPreview(node, root) && !node.closest('.footnotes'));
  refs.forEach((sup, index) => {
    const anchor = sup.querySelector('a.footnote-link');
    if (!anchor) return;
    const text = anchor.textContent;
    const parsed = /^([^\d]*)(\d+)([^\d]*)$/.exec(text);
    const next = parsed ? `${parsed[1]}${index + 1}${parsed[3]}` : String(index + 1);
    if (text !== next) anchor.textContent = next;
  });
}

function syncFootnoteSections(root) {
  for (const section of root.querySelectorAll('section.footnotes')) {
    if (!inPreview(section, root)) continue;
    const list = section.querySelector('ol');
    section.classList.toggle('wikitip-footnotes-empty', !list || !list.querySelector('li'));
  }
}

class Wikitip extends Plugin {
  onload() {
    this.records = new WeakMap();
    this.documents = new Map();
    this.cleanups = new Set();
    // We gate the modifier ourselves, including when pressed while stationary.
    this.registerHoverLinkSource('wikitip', { display: 'Wikitip', defaultMod: false });
    this.notes = new Map();
    this.views = new WeakMap();
    this.activeViews = new Set();
    this.sectionRetries = new WeakMap();
    this.ensureTimer = null;
    this.autoSaveTimer = null;
    this.flushedSources = new Map();
    this.rerenderAt = new Map();
    this.rerenderCount = new Map();
    this.active = true;
    this.registerEvent(this.app.vault.on('modify', file => {
      // A saved note can be shown in another leaf (split pane, popout). The
      // Reading view either re-renders incrementally by itself or needs the
      // audit pass to notice and rebuild; never keep stale conversions.
      this.scheduleViewRefresh(file.path);
    }));
    for (const event of ['delete', 'rename']) {
      this.registerEvent(this.app.vault.on(event, (file, oldPath) => {
        this.notes.delete(file.path);
        if (oldPath) this.notes.delete(oldPath);
        this.flushedSources.delete(file.path);
        if (oldPath) {
          this.flushedSources.delete(oldPath);
          this.rerenderAt.delete(oldPath);
          this.rerenderCount.delete(oldPath);
        }
      }));
    }
    // Drop render state along with its detached Reading-view root.
    this.registerEvent(this.app.workspace.on('layout-change', () => {
      for (const view of [...this.activeViews]) {
        if (!view.root.isConnected) this.resetView(view);
        else this.scheduleAudit(view);
      }
      this.autoSaveReadingViews();
      this.ensureAnnotatedViews();
    }));
    // A leaf can reuse the same preview root/renderer for another note; the
    // previous note's state (including an expanded render margin) must not leak.
    this.registerEvent(this.app.workspace.on('file-open', () => {
      this.pruneStaleViews();
      this.autoSaveReadingViews();
      this.ensureAnnotatedViews();
    }));
    this.registerEvent(this.app.workspace.on('active-leaf-change', () => {
      this.pruneStaleViews();
      this.autoSaveReadingViews();
      this.ensureAnnotatedViews();
    }));
    // Obsidian pauses Reading-view rendering while the window is hidden; pick
    // the conversion back up when it becomes visible again.
    this.registerDomEvent(document, 'visibilitychange', () => {
      if (document.hidden) return;
      this.autoSaveReadingViews();
      this.ensureAnnotatedViews();
      for (const view of [...this.activeViews]) {
        if (!view.root.isConnected) this.resetView(view);
        else this.scheduleAudit(view);
      }
    });
    this.registerMarkdownPostProcessor((el, ctx) => {
      if (el.closest('.markdown-source-view, .wikitip-popup')) return;
      this.attachLegacyMarkers(el, ctx);
      if (el.matches('.footnotes') || el.querySelector('.footnotes')) {
        // The footnote list can mount after its referencing sections, and an
        // incremental update can re-render the list on its own. Resolve the
        // preview root after Obsidian inserted the node: postprocessors run
        // before the section is connected to the document.
        setTimeout(() => {
          if (!this.active || !el.isConnected) return;
          const root = el.closest('.markdown-preview-view');
          if (!root) return;
          const view = this.views.get(root);
          if (view) {
            this.scheduleReconcile(view);
            this.scheduleAudit(view);
            // A re-rendered list is the first reliable signal that the DOM no
            // longer belongs to the converted source. Rebuild the view after
            // the rest of this render had its chance to adopt the new source.
            this.resyncChangedRender(view);
          }
          // Also the cheapest place to notice a Reading view rendered from an
          // unsaved editor buffer (split pane / pending save).
          const renderInfo = this.rendererSourceFor(root);
          if (renderInfo) void this.flushRenderedSource(renderInfo.markdownView, renderInfo.source);
        }, 0);
      }
      if (!el.querySelector('a.internal-link, blockquote, sup.footnote-ref') &&
        !el.matches('a.internal-link, blockquote, sup.footnote-ref')) return;
      // Some postprocessors run before the section is mounted. Defer until
      // Obsidian has had a chance to insert it and report its source range.
      const run = attempt => {
        if (!this.active) return;
        if (!el.isConnected) {
          if (attempt < 40) setTimeout(() => run(attempt + 1), 10 + attempt * 10);
          this.debug(ctx.sourcePath, null, 'section not mounted; retrying');
          return;
        }
        this.processSection(el, ctx).catch(error => {
          this.debug(ctx.sourcePath, null, error.message);
        });
      };
      if (el.isConnected) void run(0);
      else setTimeout(() => run(0), 0);
    }, 100);
    this.ensureAnnotatedViews();
  }

  debug(path, line, reason, id) {
    const message = [path, line === null ? '' : line + 1, reason, id ?? ''];
    if (OPTIONS.debug) {
      // Keep a bounded in-app trace so the debug trail survives a renderer reload.
      const trace = (globalThis.__wikitipDebug ??= []);
      trace.push({ at: Date.now(), ...{ path, line, reason, id: id ?? null } });
      if (trace.length > 200) trace.splice(0, trace.length - 200);
      console.debug('[WikiTip]', ...message);
    }
  }

  attachLegacyMarkers(el, ctx) {
    const markers = [...el.querySelectorAll('span.wiki-tip[data-tip]')];
    if (el.matches('span.wiki-tip[data-tip]')) markers.unshift(el);
    for (const marker of markers) {
      let link = marker.previousSibling;
      while (link?.nodeType === 3 && !link.textContent.trim()) link = link.previousSibling;
      if (!link?.matches?.('a.internal-link')) continue;
      this.attachWikiTip(link, marker.getAttribute('data-tip'), ctx, { type: 'legacy' }, marker);
    }
  }

  // The exact text the Reading view was rendered from. Obsidian keeps it on
  // the preview renderer (`lastText`, the same value `getSectionInfo().text`
  // exposes); using it keeps the parse independent of what is saved on disk.
  rendererSourceFor(root) {
    const markdownView = this.findMarkdownView(root);
    const renderer = markdownView?.previewMode?.renderer;
    if (!markdownView || typeof renderer?.lastText !== 'string' || !renderer.lastText) return null;
    return { markdownView, renderer, source: normalizeSource(renderer.lastText) };
  }

  async readSource(file) {
    return normalizeSource(await this.app.vault.cachedRead(file));
  }

  // Parsed-note cache keyed by the rendered source text. Every section of one
  // render resolves to the same entry, and a changed render yields a new entry
  // (which makes `viewFor` reset the stale per-view conversion state).
  getParsedNote(path, file, source) {
    const cached = this.notes.get(path);
    if (cached?.file === file && cached.source === source) return cached;
    const entry = { file, path, source };
    entry.parsed = parseWikiTips(source);
    for (const error of entry.parsed.errors) this.debug(path, error.lineStart, error.reason, error.id);
    this.notes.set(path, entry);
    return entry;
  }

  // Auto-save: a Reading view can be rendered from an editor buffer that has
  // not been written to disk yet (a mode switch or split pane renders before
  // the debounced save lands). Flush that exact buffer so the saved note and
  // every other view agree with what is displayed; conversions themselves use
  // the render source, so this is a persistence guarantee, not a gate.
  async flushRenderedSource(markdownView, source) {
    if (!OPTIONS.autoSave || !markdownView?.file || !source) return;
    if (markdownView.getMode?.() !== 'preview') return;
    const file = markdownView.file;
    const editor = markdownView.editor;
    if (typeof editor?.getValue !== 'function' ||
      normalizeSource(editor.getValue()) !== source) return;
    if (this.flushedSources.get(file.path) === source) return;
    let disk;
    try {
      disk = await this.readSource(file);
    } catch (error) {
      return;
    }
    this.flushedSources.set(file.path, source);
    if (disk === source) return;
    try {
      await markdownView.save();
      this.debug(file.path, null, 'auto-saved rendered reading source');
      this.scheduleViewRefresh(file.path);
    } catch (error) {
      this.flushedSources.delete(file.path);
      this.debug(file.path, null, 'auto-save failed: ' + error.message);
    }
  }

  // Safety net for leaves that show a Reading view but whose render was never
  // inspected (for example a background split pane switched back into view).
  // Also flushes editor buffers Obsidian still marks dirty, so switching to a
  // Reading view never depends on a manual save or on the debounced auto-save.
  autoSaveReadingViews() {
    if (!OPTIONS.autoSave || this.autoSaveTimer || !this.active) return;
    this.autoSaveTimer = setTimeout(async () => {
      this.autoSaveTimer = null;
      if (!this.active) return;
      for (const leaf of this.app.workspace.getLeavesOfType('markdown')) {
        try {
          const markdownView = leaf.view;
          if (!markdownView?.file || typeof markdownView.save !== 'function') continue;
          let dirty = false;
          try { dirty = markdownView.dirty === true; } catch (error) { dirty = false; }
          if (dirty) {
            await markdownView.save();
            this.debug(markdownView.file.path, null, 'auto-saved dirty editor buffer');
            continue;
          }
          if (markdownView.getMode?.() !== 'preview') continue;
          const root = markdownView.containerEl?.querySelector('.markdown-preview-view');
          if (!root?.isConnected) continue;
          const info = this.rendererSourceFor(root);
          if (!info) continue;
          await this.flushRenderedSource(markdownView, info.source);
        } catch (error) {
          this.debug(null, null, 'auto-save pass failed: ' + error.message);
        }
      }
    }, 0);
  }

  // A saved note may be displayed by a Reading view in another leaf: let that
  // view's audit notice the new render and rebuild the conversion state.
  scheduleViewRefresh(path) {
    if (!this.active) return;
    for (const view of [...this.activeViews]) {
      if (view.path === path && view.root.isConnected) this.scheduleAudit(view);
    }
    this.ensureAnnotatedViews();
  }

  // Per rendered Reading-view root state. Records are only mutated after the
  // source parser, the section source range and the rendered sequence agree.
  viewFor(root, entry, path, parsed) {
    let view = this.views.get(root);
    if (view?.entry === entry) return view;
    if (view) this.resetView(view);
    view = {
      root, entry, path, parsed,
      definitions: new Map(), references: new Map(), cleanups: new Set(),
      pending: new Map(), timer: null, attempts: 0, recoveries: 0,
      auditTimer: null, recoverTimer: null, mordTimer: null, mordAttempts: 0,
      mordHandled: new Set(), mordSettled: false, mordConverted: 0, convertedCount: 0,
      rendererShim: null, rendererAttempted: false,
      component: new Component(),
    };
    view.component.load();
    // Lifecycle context used by the whole-view recovery pass, which has no
    // section MarkdownPostProcessorContext of its own.
    view.ctx = {
      sourcePath: path,
      addChild: child => view.component.addChild(child),
    };
    this.views.set(root, view);
    this.activeViews.add(view);
    return view;
  }

  resetView(view) {
    clearTimeout(view.timer);
    clearTimeout(view.auditTimer);
    clearTimeout(view.recoverTimer);
    clearTimeout(view.mordTimer);
    view.timer = null;
    view.auditTimer = null;
    view.recoverTimer = null;
    view.mordTimer = null;
    view.mordAttempts = 0;
    view.mordHandled.clear();
    view.mordSettled = false;
    view.mordConverted = 0;
    view.convertedCount = 0;
    for (const cleanup of [...view.cleanups]) cleanup();
    view.cleanups.clear();
    view.pending.clear();
    view.definitions.clear();
    view.references.clear();
    view.component?.unload();
    view.component = null;
    if (view.rendererShim) {
      try {
        view.rendererShim.renderer.renderExtra = view.rendererShim.prevExtra;
        view.rendererShim.renderer.updateVirtualDisplay?.();
      } catch (error) { /* renderer may already be gone */ }
      view.rendererShim = null;
    }
    this.activeViews.delete(view);
    if (this.views.get(view.root) === view) this.views.delete(view.root);
  }

  findMarkdownView(root) {
    for (const leaf of this.app.workspace.getLeavesOfType('markdown')) {
      if (leaf.view?.containerEl?.contains(root)) return leaf.view;
    }
    return null;
  }

  // The same preview root/renderer can be reused when the leaf switches note.
  // Reset views that no longer belong to the file shown in that root, which
  // also restores a render margin expanded for the previous note.
  pruneStaleViews() {
    for (const view of [...this.activeViews]) {
      const markdownView = this.findMarkdownView(view.root);
      if (markdownView) {
        if (markdownView.file?.path !== view.path) this.resetView(view);
      } else if (!view.root.isConnected) {
        this.resetView(view);
      }
    }
  }

  // A virtualized note whose annotated sections are not in the initial render
  // window would only expand after a scroll. Detect annotations for a reading
  // leaf directly from the rendered source and expand early, so tips work
  // without scrolling.
  ensureAnnotatedViews(retry = 0) {
    if (this.ensureTimer || !this.active) return;
    this.ensureTimer = setTimeout(async () => {
      this.ensureTimer = null;
      if (!this.active) return;
      let needRetry = false;
      for (const leaf of this.app.workspace.getLeavesOfType('markdown')) {
        try {
          const markdownView = leaf.view;
          if (markdownView?.getMode?.() !== 'preview' || !markdownView.file) continue;
          const root = markdownView.containerEl?.querySelector('.markdown-preview-view');
          if (!root || !root.isConnected) continue;
          const renderer = markdownView.previewMode?.renderer;
          if (!renderer || typeof renderer.updateVirtualDisplay !== 'function') continue;
          if (Array.isArray(renderer.sections) && !renderer.sections.length) {
            needRetry = true;
            continue;
          }
          const existing = this.views.get(root);
          if (existing) {
            // An existing view can still be stale after an incremental re-render;
            // its audit pass detects and rebuilds it.
            this.scheduleAudit(existing);
            continue;
          }
          const file = markdownView.file;
          const info = this.rendererSourceFor(root);
          let source;
          if (info) {
            source = info.source;
            void this.flushRenderedSource(markdownView, source);
          } else {
            source = await this.readSource(file);
          }
          if (!this.active || !root.isConnected) continue;
          const entry = this.getParsedNote(file.path, file, source);
          const { parsed } = entry;
          if (!parsed.annotations.length && !(parsed.mordAnnotations?.length ?? 0)) continue;
          const view = this.viewFor(root, entry, file.path, parsed);
          this.expandReadingRender(view);
          this.scheduleMordPass(view);
          this.scheduleAudit(view);
        } catch (error) {
          this.debug(null, null, 'ensure annotated view failed: ' + error.message);
        }
      }
      if (needRetry && retry < 60) this.ensureAnnotatedViews(retry + 1);
    }, 150);
  }

  // Obsidian 1.15 virtualizes long Reading-view documents: only sections near
  // the viewport are mounted and the footnote list mounts at the document end.
  // The verified reference/entry conversion needs both in the same mount, so
  // expand the render margin once for a virtualized note with annotations.
  expandReadingRender(view) {
    if (view.rendererAttempted) return !!view.rendererShim;
    const markdownView = this.findMarkdownView(view.root);
    const renderer = markdownView?.previewMode?.renderer;
    if (!renderer || typeof renderer.updateVirtualDisplay !== 'function') {
      view.rendererAttempted = true;
      return false;
    }
    if (view.rendererShim && view.rendererShim.renderer !== renderer) {
      // A full rerender can replace the renderer; release the old margin first.
      try {
        view.rendererShim.renderer.renderExtra = view.rendererShim.prevExtra;
        view.rendererShim.renderer.updateVirtualDisplay?.();
      } catch (error) { /* old renderer may already be gone */ }
      view.rendererShim = null;
    }
    if (view.root.querySelector('section.footnotes')) return false;
    // Only treat it as virtualized when most sections are not mounted.
    const sections = renderer.sections;
    if (Array.isArray(sections)) {
      // The renderer fills `sections` after its parse pass; retry later then.
      if (!sections.length) return false;
      let mounted = 0;
      for (const section of sections) if (section.el?.isConnected) mounted++;
      if (mounted * 2 >= sections.length) {
        view.rendererAttempted = true;
        return false;
      }
    }
    try {
      const prevExtra = renderer.renderExtra;
      renderer.renderExtra = 1e6;
      renderer.updateVirtualDisplay();
      view.rendererShim = { renderer, prevExtra };
      this.debug(view.path, null, `expanded reading render margin (${prevExtra} -> 1e6)`);
      this.scheduleReconcile(view);
      return true;
    } catch (error) {
      view.rendererAttempted = true;
      this.debug(view.path, null, 'could not expand reading render margin: ' + error.message);
      return false;
    }
  }

  async processSection(el, ctx) {
    if (!this.active || !el.isConnected ||
      el.closest('.markdown-source-view, .internal-embed, .popover, .wikitip-popup')) return;
    const root = el.closest('.markdown-preview-view');
    if (!root) return;

    const path = ctx.sourcePath;
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) return;
    // Prefer the text this render was actually built from (it can be newer
    // than the saved file and it is what the rendered DOM corresponds to).
    const renderInfo = this.rendererSourceFor(root);
    let source;
    if (renderInfo?.markdownView.file?.path === path) {
      source = renderInfo.source;
      void this.flushRenderedSource(renderInfo.markdownView, source);
    } else {
      const section = ctx.getSectionInfo?.(el);
      if (!section || typeof section.text !== 'string' || !section.text) {
        this.retrySection(el, ctx, path);
        return;
      }
      source = normalizeSource(section.text);
    }
    const entry = this.getParsedNote(path, file, source);
    const { parsed } = entry;
    if (!parsed.annotations.length && !(parsed.mordAnnotations?.length ?? 0)) return;

    const section = ctx.getSectionInfo?.(el);
    if (!section || typeof section.text !== 'string' ||
      normalizeSource(section.text) !== source ||
      !Number.isInteger(section.lineStart) || !Number.isInteger(section.lineEnd)) {
      // A render can be in flight: the section may still report the previous
      // text, or a programmatic rerender can see an empty source for early
      // passes. Retry for a while instead of treating it as permanent.
      this.retrySection(el, ctx, path);
      return;
    }
    this.sectionRetries.delete(el);
    const { lineStart, lineEnd } = section;
    // If this render was built from a different source than the view was
    // converted for, our verified rewrites in the reused DOM must not be
    // re-paired (footnote ids may have shifted). Rebuild the whole preview.
    const existing = this.views.get(root);
    if (existing && (existing.path !== path || existing.entry !== entry)) {
      if (existing.path === path && this.hasLiveConversionState(root)) {
        const markdownView = renderInfo?.markdownView ?? this.findMarkdownView(root);
        this.rebuildReadingView(existing, markdownView, 'rendered source changed');
        return;
      }
      // The old root was replaced and carries no live conversion state.
      this.resetView(existing);
    } else if (existing && existing.entry === entry && !existing.pending.size &&
      (existing.convertedCount > 0 || existing.mordConverted > 0) &&
      !this.hasLiveConversionState(root)) {
      // A full rerender can rebuild the DOM from the same source without
      // changing the parse: the registered conversions are detached now, so
      // adopt a fresh view and convert again instead of trusting stale records.
      this.resetView(existing);
    }
    const view = this.viewFor(root, entry, path, parsed);
    // Long notes render lazily in Obsidian 1.15; the footnote list only mounts
    // at the document end, so make the renderer keep the whole note mounted.
    if (!view.rendererAttempted && !view.rendererShim) {
      this.expandReadingRender(view);
      // The renderer may not have its section list yet; retry out of band.
      if (!view.rendererShim && !view.rendererAttempted) this.ensureAnnotatedViews();
    }
    this.trackDefinition(view, el, ctx, parsed, lineStart, lineEnd);
    // Non-wikilink annotations are converted by a whole-view pass; schedule it
    // for this view even when this section only contains block/Mord tips.
    if (parsed.mordAnnotations?.length) this.scheduleMordPass(view);
    const expected = parsed.links.filter(link => link.lineStart >= lineStart && link.lineStart <= lineEnd);
    if (!expected.some(link => link.annotation?.markdown != null)) return;

    // Check the entire ordered link sequence, including unannotated occurrences.
    // Extra/unsupported links or an uncertain wrapper invalidate this section.
    const rendered = [...el.querySelectorAll('a.internal-link')];
    if (el.matches('a.internal-link')) rendered.unshift(el);
    const localLinks = rendered.filter(link => !link.closest(
      '.internal-embed, .footnotes, .callout, code, pre, blockquote'));
    if (expected.length !== localLinks.length || expected.some((item, index) =>
      !matchesRenderedLink(localLinks[index], item.targetText))) {
      this.debug(path, lineStart, `rendered link sequence mismatch expected ${expected.length} rendered ${localLinks.length}`);
      return;
    }

    let queued = false;
    expected.forEach(({ annotation }, index) => {
      if (annotation?.markdown == null) return;
      const link = localLinks[index];
      const existing = this.records.get(link);
      if (existing) {
        if (existing.type === 'legacy') this.debug(path, annotation.lineStart, 'legacy marker takes precedence');
        return;
      }
      if (view.pending.has(link)) return;
      const nativeRef = adjacentFootnote(link);
      if (!nativeRef) {
        this.debug(path, annotation.lineStart, 'no adjacent native footnote reference', annotation.id);
        return;
      }
      // Attach only after the matching footnote entry is found and verified;
      // the pair is treated as an all-or-nothing conversion.
      view.pending.set(link, {
        link, annotation, ctx,
        ref: nativeRef.parentElement,
        anchor: nativeRef,
      });
      queued = true;
    });
    if (queued) {
      view.attempts = 0;
      this.scheduleReconcile(view);
    }
  }

  retrySection(el, ctx, path) {
    const attempts = (this.sectionRetries.get(el) ?? 0) + 1;
    if (attempts <= 20) {
      this.sectionRetries.set(el, attempts);
      setTimeout(() => {
        if (!this.active || !el.isConnected) return;
        this.processSection(el, ctx).catch(error => this.debug(path, null, error.message));
      }, Math.min(20 * attempts, 200));
    } else {
      this.debug(path, null, 'missing or stale section source');
    }
  }

  scheduleReconcile(view) {
    if (view.timer || !view.pending.size) return;
    // The footnote list can mount well after the referencing section, notably
    // when a long note is still being rendered; back off instead of giving up.
    const delay = view.attempts === 0 ? 0 : Math.min(40 + view.attempts * 10, 400);
    view.timer = setTimeout(() => {
      view.timer = null;
      if (!this.active) return;
      this.reconcile(view).catch(error => this.debug(view.path, null, error.message));
    }, delay);
  }

  async reconcile(view) {
    if (!this.active || !view.root.isConnected || this.views.get(view.root) !== view) return;
    // A newer render with a different source invalidates every converter
    // node; rebuild the view instead of reconciling against a stale DOM.
    if (this.resyncChangedRender(view)) return;
    const queued = [...view.pending.entries()];
    view.pending.clear();
    const retry = [];
    let removed = 0;
    let detached = 0;
    let adopted = 0;
    for (const [link, item] of queued) {
      if (!link.isConnected || !item.ref.isConnected) { detached++; continue; }
      if (this.records.has(link)) { adopted++; continue; }
      const verified = verifiedFootnoteEntry(view.root, item.ref, item.anchor);
      if (!verified.entry) {
        retry.push([link, item, verified.reason]);
        continue;
      }
      const restore = detachFootnotePair(item.ref, verified.entry);
      const id = item.annotation.id;
      const cleanup = this.attachWikiTip(link, item.annotation.markdown, item.ctx, {
        type: item.annotation.type,
        id,
        onDetach: () => {
          restore();
          renumberFootnotes(view.root);
          syncFootnoteSections(view.root);
          if (id) this.countDefinitionReference(view, id, -1);
        },
      });
      if (!cleanup) {
        restore();
        continue;
      }
      view.cleanups.add(cleanup);
      if (id) this.countDefinitionReference(view, id, 1);
      view.convertedCount++;
      removed++;
    }
    if (removed) {
      renumberFootnotes(view.root);
      syncFootnoteSections(view.root);
    }
    // Definitions are located from the live DOM; the section postprocessor may
    // not run when Obsidian reuses unchanged sections from an earlier render.
    this.syncDefinitions(view);
    this.debug(view.path, null, `reconcile queued=${queued.length} removed=${removed} retry=${retry.length} detached=${detached} adopted=${adopted}`);
    if (retry.length) {
      // The footnote list may mount after the referencing sections.
      if (view.attempts < 200) {
        view.attempts++;
        for (const [link, item] of retry) view.pending.set(link, item);
        this.scheduleReconcile(view);
      } else {
        // Keep the pending pairs; a later footnote-section/layout pass can
        // still complete the conversion once the list is mounted.
        for (const [link, item] of retry) view.pending.set(link, item);
        view.attempts = 0;
        if (!view.retryLogged) {
          view.retryLogged = true;
          for (const [, item, reason] of retry) {
            this.debug(view.path, item.annotation.lineStart,
              'footnote cleanup still pending: ' + reason, item.annotation.id);
          }
        }
        this.recover(view);
      }
    } else {
      view.attempts = 0;
      view.retryLogged = false;
    }
    // Obsidian can replace a freshly mounted Reading-view section after the
    // postprocessor ran. Re-bind any annotations whose original nodes are gone.
    if (detached) this.recover(view);
    // Wikilink cleanup is settled here (or retrying); non-wikilink tips can be
    // matched next, as long as no verified pair is still pending.
    if (!view.pending.size) this.scheduleMordPass(view);
    this.scheduleAudit(view);
  }

  // ---- Non-wikilink WikiTips (V3) -----------------------------------------
  // An annotation appended to any rendered inline Mord is converted with the
  // same verified all-or-nothing gate as a wikilink tip. The native footnote
  // reference itself identifies the target (its previous sibling is the Mord);
  // parsed markers are matched to those references by payload in document
  // order, and anything ambiguous, out of scope or unverifiable stays native.
  scheduleMordPass(view) {
    if (view.mordTimer || !this.active) return;
    if (view.mordSettled || !(view.parsed.mordAnnotations?.length)) return;
    const delay = view.mordAttempts === 0 ? 0 : Math.min(40 + view.mordAttempts * 10, 400);
    view.mordTimer = setTimeout(() => {
      view.mordTimer = null;
      if (!this.active || !view.root.isConnected || this.views.get(view.root) !== view) return;
      if (view.pending.size) {
        // Verified wikilink cleanup has priority; retry afterwards.
        this.scheduleMordPass(view);
        return;
      }
      const state = this.runMordPass(view);
      if (state === 'retry' && view.mordAttempts < 30) {
        view.mordAttempts++;
        this.scheduleMordPass(view);
      }
    }, delay);
  }

  runMordPass(view) {
    const all = (view.parsed.mordAnnotations ?? []).filter(item => item.markdown != null);
    const remaining = all.filter(item => !view.mordHandled.has(item));
    if (!remaining.length) {
      view.mordSettled = true;
      view.mordAttempts = 0;
      return 'done';
    }
    const root = view.root;
    const candidates = [];
    for (const sup of root.querySelectorAll('sup.footnote-ref')) {
      if (!inPreview(sup, root) || sup.closest('.footnotes')) continue;
      const anchor = sup.querySelector('a.footnote-link');
      if (!anchor) continue;
      // A wikilink target belongs to the wikilink syntax (even when its pair is
      // still native because the payload/definition was invalid).
      const previous = sup.previousSibling;
      if (previous?.nodeType === 1 && previous.matches('a.internal-link')) continue;
      const target = mordTargetBefore(sup);
      const space = spaceMordTarget(sup);
      const verified = verifiedFootnoteEntry(root, sup, anchor);
      if (!verified.entry) continue;
      // Strip the back-reference arrow so block payloads compare exactly.
      const entryClone = verified.entry.cloneNode(true);
      for (const backref of entryClone.querySelectorAll('a.footnote-backref')) backref.remove();
      const entryText = entryClone.textContent.replace(/\s+/g, ' ').trim();
      if (!entryText.startsWith('>')) continue;
      // Unsupported targets (headings, callouts, ...) still participate in the
      // document-order matching so they cannot misalign later annotations, but
      // their native rendering is left untouched.
      candidates.push({ sup, anchor, target, space, entryText, convertible: !!(target || space) });
    }
    // No candidate at all usually means the footnote list has not mounted yet.
    if (!candidates.length) return 'retry';
    const pairs = [];
    let cursor = 0;
    for (const annotation of remaining) {
      let found = -1;
      for (let index = cursor; index < candidates.length; index++) {
        if (this.mordEntryMatches(annotation, candidates[index].entryText)) { found = index; break; }
      }
      if (found < 0) return 'retry';
      pairs.push([annotation, candidates[found]]);
      cursor = found + 1;
    }
    let converted = 0;
    for (const [annotation, candidate] of pairs) {
      if (!candidate.convertible) {
        // Recognised syntax, unsupported target: keep the native footnote.
        view.mordHandled.add(annotation);
        this.debug(view.path, annotation.lineStart,
          'non-wiki target is out of scope (heading/callout/embed); native rendering kept', annotation.id);
        continue;
      }
      // The parsed marker form must match the rendered shape: a marker appended
      // to whitespace renders a "?" instead of an inline Mord. A mismatch means
      // the source/DOM association is not what we expect: keep native.
      if (annotation.space ? !candidate.space : !candidate.target) {
        view.mordHandled.add(annotation);
        this.debug(view.path, annotation.lineStart,
          'non-wiki target shape mismatch; native rendering kept', annotation.id);
        continue;
      }
      try {
        if (this.convertMordCandidate(view, annotation, candidate)) {
          view.mordHandled.add(annotation);
          view.mordConverted++;
          converted++;
        }
      } catch (error) {
        this.debug(view.path, annotation.lineStart, 'non-wiki tip failed: ' + error.message);
      }
    }
    view.mordAttempts = 0;
    if (converted) {
      renumberFootnotes(root);
      syncFootnoteSections(root);
      this.syncDefinitions(view);
      this.debug(view.path, null, `non-wiki tips converted=${converted}`);
    }
    if (view.mordHandled.size >= all.length) {
      view.mordSettled = true;
      return 'done';
    }
    return 'retry';
  }

  // Match a parsed marker to a native annotation reference using the footnote
  // list text (">payload" for inline, ">#id" for block annotations) and the
  // first word of the payload; this keeps genuine footnotes whose text begins
  // with ">" out of the conversion.
  mordEntryMatches(annotation, entryText) {
    if (annotation.type === 'block') return entryText === '>#' + annotation.id;
    const first = /[\p{L}\p{N}]+/u.exec(annotation.markdown ?? '');
    if (!first) return entryText.startsWith('>');
    const entryFirst = /[\p{L}\p{N}]+/u.exec(entryText.replace(/^>\s*/, ''));
    return !!entryFirst && entryFirst[0] === first[0];
  }

  convertMordCandidate(view, annotation, candidate) {
    const root = view.root;
    const { sup, anchor, target } = candidate;
    const verified = verifiedFootnoteEntry(root, sup, anchor);
    if (!verified.entry) return false;
    let element;
    let wrapped = null;
    let spaceNodes = null;
    let alreadyUnderlined = false;
    let kind;
    if (annotation.space) {
      if (sup.parentElement?.closest('.wikitip-mord')) return false;
      spaceNodes = insertSpaceMord(sup);
      element = spaceNodes.marker;
      kind = 'space';
    } else if (target.type === 'text') {
      if (target.node.parentElement?.closest('.wikitip-mord')) return false;
      alreadyUnderlined = hasUnderlineFormatting(target.node.parentElement);
      wrapped = wrapTrailingWord(target);
      element = wrapped;
      kind = 'text';
    } else {
      element = target.el;
      if (this.records.get(element) || element.matches('.wikitip-mord')) return false;
      kind = mordKindOf(element);
      alreadyUnderlined = hasUnderlineFormatting(element);
      // Our dashed underline must not replace a Markdown text decoration (a
      // strike-through): draw it on a wrapper around the element instead.
      if (!alreadyUnderlined && element.matches('s, del, strike')) {
        wrapped = wrapMordElement(element);
        element = wrapped;
      }
    }
    const kindClass = 'wikitip-kind-' + kind;
    element.classList.add('wikitip-mord', kindClass);
    if (alreadyUnderlined) element.classList.add('wikitip-already-underlined');
    // All-or-nothing: the pair is detached only after the gate above and the
    // target decoration; any attach failure restores both.
    const restore = detachFootnotePair(sup, verified.entry);
    const id = annotation.id;
    const titleText = mordTitleText(element);
    const cleanup = this.attachWikiTip(element, annotation.markdown, view.ctx, {
      type: 'mord',
      kind,
      id,
      space: !!annotation.space,
      titleText,
      previewable: false,
      onDetach: () => {
        restore();
        if (spaceNodes) {
          spaceNodes.marker.remove();
          spaceNodes.gap?.remove();
        } else if (wrapped) unwrapMordSpan(wrapped);
        else element.classList.remove('wikitip-mord', 'wikitip-already-underlined', kindClass);
        renumberFootnotes(root);
        syncFootnoteSections(root);
        if (id) this.countDefinitionReference(view, id, -1);
      },
    }, element);
    if (!cleanup) {
      restore();
      if (spaceNodes) {
        spaceNodes.marker.remove();
        spaceNodes.gap?.remove();
      } else if (wrapped) unwrapMordSpan(wrapped);
      else element.classList.remove('wikitip-mord', 'wikitip-already-underlined', kindClass);
      return false;
    }
    view.cleanups.add(cleanup);
    if (id) this.countDefinitionReference(view, id, 1);
    view.convertedCount++;
    this.debug(view.path, annotation.lineStart, 'non-wiki tip converted', id ?? undefined);
    return true;
  }

  // True when this preview still carries the plugin's verified rewrites (a
  // converted link or a hidden definition). Such DOM cannot be trusted after
  // the renderer swapped in a different source: the saved footnote references
  // are positional and can now point at different entries.
  hasLiveConversionState(root) {
    if (root.querySelector('.wikitip-definition-hidden')) return true;
    for (const node of root.querySelectorAll('.wikitip-link, .wikitip-mord')) {
      if (this.records.get(node)) return true;
    }
    return false;
  }

  // Re-rendering the whole preview is the only safe way to re-run the verified
  // conversion when the rendered source changed underneath a view whose DOM
  // still contains our footnote rewrites. Throttled to coalesce typing bursts
  // and bounded per source settlement so a pathological render loop stops.
  rebuildReadingView(view, markdownView, reason) {
    if (!this.active || !view.root.isConnected || this.views.get(view.root) !== view) return false;
    const preview = markdownView?.previewMode;
    if (typeof preview?.rerender !== 'function') {
      this.debug(view.path, null, (reason || 'changed render') + ': rerender unavailable; keeping native render');
      this.resetView(view);
      return true;
    }
    const now = Date.now();
    const last = this.rerenderAt.get(view.path) ?? 0;
    if (now - last < 400) {
      // Coalesce the rapid incremental updates of an editing burst.
      setTimeout(() => this.scheduleAudit(view), 450);
      return true;
    }
    const count = this.rerenderCount.get(view.path) ?? 0;
    if (count >= 8) {
      this.debug(view.path, null, 'reading-view rebuild budget exhausted');
      this.resetView(view);
      return true;
    }
    this.rerenderAt.set(view.path, now);
    this.rerenderCount.set(view.path, count + 1);
    this.debug(view.path, null, `${reason || 'changed render'}; rebuilding reading view (${count + 1})`);
    this.resetView(view);
    setTimeout(() => {
      if (!this.active) return;
      try {
        preview.rerender(true);
      } catch (error) {
        this.debug(view.path, null, 'reading view rebuild failed: ' + error.message);
        this.ensureAnnotatedViews();
      }
    }, 0);
    return true;
  }

  // Obsidian's Reading view updates incrementally: a source change re-renders
  // only the changed blocks and the footnote list, while the rest of the DOM —
  // including the plugin's verified footnote rewrites — is reused. Reusing
  // those nodes is unsafe because footnote ids are positional and can shift
  // when footnotes are added/removed, so the whole preview is rebuilt from the
  // new source instead. Returns true when the current view was torn down.
  resyncChangedRender(view) {
    if (!this.active || !view.root.isConnected || this.views.get(view.root) !== view) return false;
    const info = this.rendererSourceFor(view.root);
    if (!info || info.markdownView.file?.path !== view.path) return false;
    if (info.source === view.entry.source) {
      // The render settled back on the converted source; allow new repairs.
      this.rerenderCount.delete(view.path);
      return false;
    }
    if (!this.hasLiveConversionState(view.root)) {
      // Nothing was rewritten in the reused DOM; a fresh view can be adopted.
      this.resetView(view);
      this.ensureAnnotatedViews();
      return true;
    }
    return this.rebuildReadingView(view, info.markdownView, 'incremental render changed');
  }

  // After a render settles, check that every resolved annotation still has a
  // live attachment and that the definition/footnote state matches the parsed
  // source. Cheap; catches replaced render trees that lost listeners.
  scheduleAudit(view) {
    if (view.auditTimer || !this.active) return;
    view.auditTimer = setTimeout(() => {
      view.auditTimer = null;
      if (!this.active || !view.root.isConnected || this.views.get(view.root) !== view) return;
      // The renderer may have re-rendered a subset of the DOM for a new source;
      // never trust conversions across such a change.
      if (this.resyncChangedRender(view)) return;
      // Definitions and footnote numbers do not depend on a section having
      // been postprocessed in this render, so always re-sync them from the DOM.
      this.syncDefinitions(view);
      renumberFootnotes(view.root);
      syncFootnoteSections(view.root);
      // Non-wikilink tips have their own pass; a converted Mord must not mask a
      // missing wikilink tip, so the two counts are compared separately.
      this.scheduleMordPass(view);
      const expected = view.parsed.links.filter(link => link.annotation?.markdown != null).length;
      let liveNew = 0;
      for (const link of view.root.querySelectorAll('a.internal-link')) {
        const record = this.records.get(link);
        if (record && record.type !== 'legacy' && record.type !== 'mord' && inPreview(link, view.root)) liveNew++;
      }
      let legacyMissing = false;
      for (const marker of view.root.querySelectorAll('span.wiki-tip[data-tip]')) {
        if (!inPreview(marker, view.root)) continue;
        let link = marker.previousSibling;
        while (link?.nodeType === 3 && !link.textContent.trim()) link = link.previousSibling;
        if (!link?.matches?.('a.internal-link')) continue;
        if (this.records.get(link)?.type !== 'legacy') { legacyMissing = true; break; }
      }
      if (liveNew < expected || legacyMissing) {
        this.debug(view.path, null, `audit: ${liveNew}/${expected} tips live, recovering`);
        this.recover(view);
      }
    }, 600);
  }

  retryRecovery(view) {
    if (!this.active || view.recoverTimer || view.recoveries >= 8) return;
    view.recoverTimer = setTimeout(() => {
      view.recoverTimer = null;
      this.recover(view);
    }, 150);
  }

  // Locate the live rendered containers of parsed block-quote definitions.
  // Used to keep definition hiding correct when a render is replaced.
  liveDefinitionQuotes(view) {
    const quotes = new Map();
    for (const quote of view.root.querySelectorAll('blockquote')) {
      if (!inPreview(quote, view.root)) continue;
      const parent = quote.parentElement;
      if (parent?.closest('blockquote')) continue;
      const header = quote.firstElementChild;
      if (header?.tagName !== 'P') continue;
      const em = header.firstElementChild;
      if (em?.tagName !== 'EM' || !header.nextSibling) continue;
      const id = em.textContent;
      if (!view.parsed.definitions.has(id) || quotes.has(id)) continue;
      const rest = header.textContent.slice(em.textContent.length);
      if (!rest.startsWith(':')) continue;
      quotes.set(id, quote);
    }
    return quotes;
  }

  syncDefinitions(view) {
    for (const [id, quote] of this.liveDefinitionQuotes(view)) {
      view.definitions.set(id, quote);
      quote.classList.toggle('wikitip-definition-hidden', view.references.has(id));
    }
  }

  // Whole-view fallback: re-associate parsed annotations with the live DOM by
  // their verified source order. Used only when a section render was replaced.
  recover(view) {
    if (!this.active || !view.root.isConnected || this.views.get(view.root) !== view) return;
    if (this.resyncChangedRender(view)) return;
    if (view.recoveries >= 8) return;
    const { parsed } = view;
    if (!parsed) return;
    const root = view.root;
    const legacyMarkers = root.querySelectorAll('span.wiki-tip[data-tip]').length;
    if (!parsed.annotations.length && !legacyMarkers && !(parsed.mordAnnotations?.length ?? 0)) return;
    view.recoveries++;
    this.syncDefinitions(view);
    // Re-bind legacy markers as well; a replaced render drops their listeners.
    this.attachLegacyMarkers(root, view.ctx);
    const live = [...root.querySelectorAll('a.internal-link')].filter(link =>
      inPreview(link, root) && !link.closest(
        '.internal-embed, .footnotes, .callout, .wikitip-popup, code, pre, blockquote'));
    if (live.length !== parsed.links.length) {
      this.debug(view.path, null, `recovery link count mismatch ${live.length}/${parsed.links.length}`);
      this.retryRecovery(view);
      return;
    }
    if (parsed.links.some((item, index) => !matchesRenderedLink(live[index], item.targetText))) {
      this.debug(view.path, null, 'recovery link sequence mismatch');
      this.retryRecovery(view);
      return;
    }
    let queued = false;
    let missed = 0;
    parsed.links.forEach((item, index) => {
      const annotation = item.annotation;
      if (annotation?.markdown == null) return;
      const link = live[index];
      if (this.records.has(link) || view.pending.has(link)) return;
      const nativeRef = adjacentFootnote(link);
      if (!nativeRef) {
        missed++;
        this.debug(view.path, annotation.lineStart, 'recovery: no adjacent native footnote reference', annotation.id);
        return;
      }
      view.pending.set(link, {
        link, annotation, ctx: view.ctx,
        ref: nativeRef.parentElement,
        anchor: nativeRef,
      });
      queued = true;
    });
    if (queued) {
      view.attempts = 0;
      this.scheduleReconcile(view);
    } else if (missed) {
      this.retryRecovery(view);
    }
  }

  trackDefinition(view, el, ctx, parsed, lineStart, lineEnd) {
    const definition = [...parsed.definitions.values()].find(def =>
      def.lineStart === lineStart && def.lineEnd === lineEnd);
    if (!definition || view.definitions.has(definition.id)) return;
    const quote = el.matches('blockquote') ? el : el.firstElementChild;
    if (!quote?.matches('blockquote') || (quote !== el &&
      (el.childElementCount !== 1 || [...el.childNodes].some(node =>
        node.nodeType === 3 && node.textContent.trim())))) {
      this.debug(ctx.sourcePath, lineStart, 'definition is not a dedicated rendered quote', definition.id);
      return;
    }
    const header = quote.firstElementChild?.firstChild;
    if (!header?.matches?.('em') || header.textContent !== definition.id ||
      !header.nextSibling?.textContent.startsWith(':')) {
      this.debug(ctx.sourcePath, lineStart, 'rendered definition header mismatch', definition.id);
      return;
    }
    const { id } = definition;
    view.definitions.set(id, quote);
    quote.classList.toggle('wikitip-definition-hidden', view.references.has(id));
    const child = new MarkdownRenderChild(quote);
    const cleanup = () => {
      quote.classList.remove('wikitip-definition-hidden');
      if (view.definitions.get(id) === quote) view.definitions.delete(id);
      view.cleanups.delete(cleanup);
      this.cleanups.delete(cleanup);
    };
    view.cleanups.add(cleanup);
    this.cleanups.add(cleanup);
    child.register(cleanup);
    ctx.addChild(child);
  }

  countDefinitionReference(view, id, delta) {
    const count = (view.references.get(id) ?? 0) + delta;
    if (count > 0) view.references.set(id, count);
    else view.references.delete(id);
    view.definitions.get(id)?.classList.toggle('wikitip-definition-hidden', count > 0);
  }

  attachWikiTip(link, markdown, ctx, metadata, lifecycleEl = link) {
    if (this.records.has(link)) return;
    const doc = link.ownerDocument;
    const state = this.watchDocument(doc);
    const record = { link, sourcePath: ctx.sourcePath,
      markdown, ...metadata, title: link.getAttribute('title') };
    this.records.set(link, record);
    link.classList.add('wikitip-link');
    link.removeAttribute('title'); // Avoid a competing browser title tooltip.
    const over = event => {
      // Stop the Reading view's delegated hover handler, while allowing
      // ordinary clicks to work.
      event.stopPropagation();
      clearTimeout(state.hideTimer);
      state.lastEvent = event;
      state.hovered = record;
      if (!link.contains(event.relatedTarget)) {
        this.switchTo(state, record, this.modified(event), event);
      }
    };
    link.addEventListener('mouseover', over);
    const child = new MarkdownRenderChild(lifecycleEl);
    const cleanup = () => {
      if (this.records.get(link) !== record) return;
      if (state.current === record) this.close(state);
      if (state.hovered === record) state.hovered = null;
      link.classList.remove('wikitip-link', 'wikitip-preview-mode');
      if (record.title !== null) link.setAttribute('title', record.title);
      this.records.delete(link);
      link.removeEventListener('mouseover', over);
      this.cleanups.delete(cleanup);
      metadata.onDetach?.();
    };
    this.cleanups.add(cleanup);
    child.register(cleanup);
    ctx.addChild(child);
    return cleanup;
  }

  watchDocument(doc) {
    if (this.documents.has(doc)) return this.documents.get(doc);
    const state = { doc, hovered: null, current: null, mode: null,
      parent: { hoverPopover: null }, lastEvent: null };
    this.documents.set(doc, state);
    const lookup = target => this.records.get(target?.closest?.('.wikitip-link'));
    this.registerDomEvent(doc, 'mouseout', event => {
      const record = lookup(event.target);
      if (record && !record.link.contains(event.relatedTarget)) {
        state.hovered = null;
        if (state.mode === 'tip') this.scheduleClose(state);
      }
    }, true);
    for (const type of ['keydown', 'keyup']) {
      this.registerDomEvent(doc, type, event => {
        if (event.key === 'Escape') { this.close(state); return; }
        if (event.key !== OPTIONS.modifier || event.repeat || !state.hovered) return;
        event.stopPropagation();
        this.switchTo(state, state.hovered, type === 'keydown', event);
      }, true);
    }
    this.registerDomEvent(doc, 'scroll', () => {
      if (state.mode === 'tip') this.positionTip(state);
    }, true);
    this.registerDomEvent(doc.defaultView, 'resize', () => this.positionTip(state));
    this.registerDomEvent(doc.defaultView, 'blur', () => {
      this.close(state); state.hovered = null;
    });
    this.register(() => this.close(state));
    return state;
  }

  modified(event) {
    return OPTIONS.modifier === 'Meta' ? event.metaKey : event.ctrlKey;
  }

  scheduleClose(state) {
    clearTimeout(state.showTimer);
    clearTimeout(state.hideTimer);
    state.hideTimer = setTimeout(() => this.close(state), OPTIONS.hideDelay);
  }

  positionTip(state) {
    if (!state.panel || !state.current) return;
    const panel = state.panel;
    const rect = state.current.link.getBoundingClientRect();
    const win = state.doc.defaultView;
    const margin = 12;
    const left = Math.max(margin, Math.min(rect.left, win.innerWidth - panel.offsetWidth - margin));
    let top = rect.bottom + OPTIONS.panelGap;
    if (top + panel.offsetHeight > win.innerHeight - margin) {
      top = rect.top - panel.offsetHeight - OPTIONS.panelGap;
    }
    panel.style.left = `${left}px`;
    panel.style.top = `${Math.max(margin, top)}px`;
  }

  close(state) {
    clearTimeout(state.showTimer);
    clearTimeout(state.hideTimer);
    state.panel?.remove();
    state.panel = null;
    state.component?.unload();
    state.component = null;
    const popover = state.parent.hoverPopover;
    state.parent.hoverPopover = null;
    if (popover) {
      // Component.unload is public; don't call undocumented hide/detach methods.
      popover.unload();
      popover.hoverEl.remove();
    }
    state.current?.link.classList.remove('wikitip-preview-mode');
    state.current = null;
    state.mode = null;
  }

  switchTo(state, record, preview, event) {
    if (!record.link.isConnected) return;
    // Non-wikilink Mords have no destination for core Page Preview.
    const wantsPreview = preview && record.previewable !== false;
    const mode = wantsPreview ? 'preview' : 'tip';
    if (state.current === record && state.mode === mode && (state.parent.hoverPopover || state.panel)) return;
    this.close(state);
    state.current = record;
    state.mode = mode;
    record.link.classList.toggle('wikitip-preview-mode', wantsPreview);
    if (wantsPreview) {
      // The core plugin renders the actual destination, including headings/blocks.
      // A MouseEvent also covers Ctrl pressed while the pointer is stationary.
      const last = state.lastEvent;
      const evt = new state.doc.defaultView.MouseEvent('mouseover', {
        clientX: last?.clientX || 0, clientY: last?.clientY || 0,
        ctrlKey: OPTIONS.modifier === 'Control', metaKey: OPTIONS.modifier === 'Meta',
        shiftKey: event.shiftKey, altKey: event.altKey,
        view: state.doc.defaultView,
      });
      this.app.workspace.trigger('hover-link', {
        event: evt, source: 'wikitip', hoverParent: state.parent,
        targetEl: record.link,
        linktext: record.link.getAttribute('data-href') || record.link.getAttribute('href'),
        sourcePath: record.sourcePath,
      });
      return;
    }

    // Own the tooltip lifecycle explicitly; core still owns Page Preview.
    const component = new Component();
    component.load();
    state.component = component;
    const panel = state.doc.createElement('div');
    state.panel = panel;
    panel.className = 'wikitip-popup';
    panel.style.visibility = 'hidden';
    state.doc.body.appendChild(panel);
    component.registerDomEvent(panel, 'mouseenter', () => clearTimeout(state.hideTimer));
    component.registerDomEvent(panel, 'mouseleave', () => this.scheduleClose(state));
    const ResizeObserverClass = state.doc.defaultView.ResizeObserver;
    if (ResizeObserverClass) {
      const observer = new ResizeObserverClass(() => this.positionTip(state));
      observer.observe(panel);
      component.register(() => observer.disconnect());
    }
    state.showTimer = setTimeout(() => {
      if (state.panel !== panel || state.hovered !== record || !record.link.isConnected) return;
      this.positionTip(state);
      panel.style.visibility = 'visible';
    }, OPTIONS.showDelay);
    panel.setAttribute('role', 'tooltip');
    panel.style.setProperty('--wikitip-link-color',
      state.doc.defaultView.getComputedStyle(record.link).color);
    const title = state.doc.createElement('div');
    title.className = 'wikitip-title markdown-rendered';
    // Show the target as it appears in the note (own Markdown decoration)
    // instead of a plain-text copy; fall back to text if it is already gone.
    if (record.link?.isConnected) {
      title.appendChild(cloneTitleElement(record.link));
    } else {
      title.textContent = record.titleText ?? record.link.textContent;
    }
    panel.appendChild(title);
    const body = state.doc.createElement('div');
    body.className = 'wikitip-body markdown-rendered';
    panel.appendChild(body);
    // Body rendering is scoped to the panel and cleaned up on close.
    MarkdownRenderer.render(this.app, record.markdown, body, record.sourcePath, component)
      .catch(error => {
        console.error('Wikitip: render failed', error);
        body.textContent = record.markdown;
      });
  }

  onunload() {
    this.active = false;
    clearTimeout(this.ensureTimer);
    clearTimeout(this.autoSaveTimer);
    this.ensureTimer = null;
    this.autoSaveTimer = null;
    this.notes.clear();
    this.flushedSources.clear();
    this.rerenderAt.clear();
    this.rerenderCount.clear();
    for (const view of [...this.activeViews]) this.resetView(view);
    for (const cleanup of [...this.cleanups]) cleanup();
    for (const state of this.documents.values()) this.close(state);
    this.documents.clear();
  }
}

module.exports = Wikitip;
// Exposed so the pure parser can be tested outside Obsidian:
//   node --test tests/syntax.test.js   (or: node --test)
module.exports.parseWikiTips = parseWikiTips;
