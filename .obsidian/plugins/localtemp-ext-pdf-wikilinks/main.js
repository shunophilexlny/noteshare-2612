const { Notice, Plugin, editorInfoField, editorLivePreviewField, parseLinktext } = require("obsidian");
const { EditorView } = require("@codemirror/view");
const path = require("path");

// Obsidian uses file:D:/... verbatim. The URL spellings can contain escapes.
function pathFromWikilink(target) {
  let value = target.slice("file:".length).replace(/\\/g, "/");
  if (value.startsWith("//")) {
    if (process.platform === "win32") value = value.replace(/^\/{2,3}(?=[a-z]:\/)/i, "");
    else if (value.startsWith("///")) value = value.slice(2);
    try {
      value = decodeURIComponent(value);
    } catch {
      // A manually written link can contain a literal percent sign.
    }
  }
  return value;
}

function isLocalPdf(value) {
  if (typeof value !== "string" || value.includes("\0") || !/\.pdf$/i.test(value)) return false;
  if (process.platform === "win32") return /^[a-z]:[\\/]/i.test(value);
  return value.startsWith("/") && !value.startsWith("//");
}

// Keep inherited methods live so PDF++ can patch or unpatch its own handlers.
function wrapMethod(plugin, owner, name, wrap) {
  const original = Object.getOwnPropertyDescriptor(owner, name);
  const previous = (...args) =>
    (original?.value ?? Object.getPrototypeOf(owner)[name]).apply(owner, args);
  let handler = wrap(previous);
  const wrapper = (...args) => handler(...args);
  owner[name] = wrapper;
  plugin.register(() => {
    handler = previous;
    if (owner[name] !== wrapper) return;
    if (original) Object.defineProperty(owner, name, original);
    else delete owner[name];
  });
}

module.exports = class LocalPdfPageLinks extends Plugin {
  onload() {
    const { workspace, metadataCache } = this.app;
    this.opening = new Map();
    wrapMethod(this, workspace, "openLinkText", previous => (link, source, pane, options) => {
      const { path: target, subpath } = parseLinktext(link);
      if (/^file:/i.test(target)) {
        const absolute = pathFromWikilink(target);
        if (isLocalPdf(absolute)) return this.openAbsolute(absolute, subpath, pane, options);
      } else if (/\.pdf$/i.test(target)) {
        const file = metadataCache.getFirstLinkpathDest(target, source);
        if (file?.extension.toLowerCase() === "pdf") return this.openPdf(file, subpath, pane, options);
      }
      return previous(link, source, pane, options);
    });

    // Source mode turns Ctrl+click into ordinary navigation before openLinkText runs.
    this.registerEditorExtension(EditorView.domEventHandlers({
      click(event, view) {
        if (event.button !== 0 || !event.ctrlKey || event.altKey || event.shiftKey) return false;
        if (view.state.field(editorLivePreviewField, false) !== false) return false;
        const info = view.state.field(editorInfoField, false);
        const editor = info?.editor;
        const token = editor?.getClickableTokenAt?.(editor.posAtMouse(event));
        if (token?.type !== "internal-link" || !/\.pdf$/i.test(parseLinktext(token.text).path)) return false;
        event.stopPropagation();
        workspace.openLinkText(token.text, info.file?.path ?? "", "tab");
        return true;
      },
    }));

    const preview = this.app.internalPlugins.plugins["page-preview"]?.instance;
    if (typeof preview?.onLinkHover === "function") {
      wrapMethod(this, preview, "onLinkHover", previous => (parent, element, link, source, state) => {
        const { path: target, subpath } = parseLinktext(link);
        if (/^file:/i.test(target)) {
          const absolute = pathFromWikilink(target);
          const file = isLocalPdf(absolute) && this.resolveAbsolute(absolute);
          // Page Preview can resolve a page within its source PDF. Keep normal hover
          // timing, modifier keys and PDF++ rendering without changing the vault index.
          if (file) return previous(parent, element, subpath, file.path, state);
        }
        return previous(parent, element, link, source, state);
      });
    }

    this.addCommand({
      id: "copy-page-url",
      name: "Copy Obsidian URL for current PDF page",
      checkCallback: (checking) => {
        const view = workspace.activeLeaf?.view;
        if (view?.getViewType() !== "pdf" || !view.file) return false;
        const { page } = view.getState();
        if (!Number.isSafeInteger(page) || page < 1) return false;
        if (!checking) this.copyPageUrl(view, page).catch(error => new Notice(error.message));
        return true;
      },
    });

    this.registerObsidianProtocolHandler("local-pdf-page", ({ target, page }) => {
      if (!isLocalPdf(target) || !/^[1-9]\d*$/.test(page) || !Number.isSafeInteger(Number(page))) {
        new Notice("This link needs an absolute local PDF path and a positive page number.");
        return;
      }
      return this.openAbsolute(target, "#page=" + page);
    });
  }

  resolveAbsolute(absolute) {
    const { vault } = this.app;
    const normalized = path.normalize(absolute).split(path.sep).join("/");
    return vault.resolveFilePath?.(normalized) ?? vault.getFileByPath("file:" + normalized);
  }

  async openAbsolute(absolute, subpath, pane, options) {
    const file = this.resolveAbsolute(absolute);
    if (!file) {
      new Notice("PDF not found: " + absolute);
      return;
    }
    return this.openPdf(file, subpath, pane, options);
  }

  fileKey(filePath) {
    const fullPath = path.resolve(this.app.vault.adapter.getBasePath(), filePath.replace(/^file:/i, ""));
    return process.platform === "win32" ? fullPath.toLowerCase() : fullPath;
  }

  async openPdf(file, subpath, pane, options) {
    const { workspace } = this.app;
    const key = this.fileKey(file.path);
    const eState = { ...options?.eState };
    if (subpath) eState.subpath = subpath;

    // Serialize clicks until the viewer has attached the file and applied its first page.
    while (this.opening.has(key)) await this.opening.get(key);
    // Ctrl+click and explicit pane commands request a separate view.
    const existing = !pane && workspace.getLeavesOfType("pdf").find(leaf => {
      const filePath = leaf.view.file?.path ?? leaf.getViewState().state?.file;
      return filePath && this.fileKey(filePath) === key;
    });
    // Vertical Tabs can return from openFile while the PDF is still loading.
    // Await the actual view transition before handling another page request.
    const opening = existing
      ? this.revealPdf(existing, eState)
      : workspace.getLeaf(pane || "tab").setViewState({
          type: "pdf",
          state: { ...options?.state, file: file.path },
          active: options?.active ?? true,
          group: options?.group,
        }, eState);
    this.opening.set(key, opening);
    try {
      await opening;
    } finally {
      this.opening.delete(key);
    }
  }

  async revealPdf(leaf, eState) {
    const { workspace } = this.app;
    // Selecting a restored tab can start its load before revealLeaf awaits it.
    // Keep that first promise so the saved scroll position cannot override the link.
    const ready = leaf.loadIfDeferred();
    await workspace.revealLeaf(leaf);
    workspace.setActiveLeaf(leaf, { focus: true });
    await ready;
    if (Object.keys(eState).length) leaf.setEphemeralState(eState);
  }

  async copyPageUrl(view, page) {
    const { vault } = this.app;
    const { file } = view;
    const target = file.path.startsWith("file:")
      ? file.path.slice("file:".length)
      : path.join(vault.adapter.getBasePath(), file.path).split(path.sep).join("/");
    const query = new URLSearchParams({ vault: vault.getName(), target, page: String(page) });
    // Obsidian's desktop protocol handler treats '+' literally, even in the query.
    const url = "obsidian://local-pdf-page?" + query.toString().replace(/\+/g, "%20");
    await view.containerEl.ownerDocument.defaultView.navigator.clipboard.writeText(url);
    new Notice("Copied Obsidian URL for PDF page " + page);
  }
};
