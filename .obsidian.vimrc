" Quick switch back
"" works for Insert Mode and Replace Mode
imap jj <Esc>
imap hh <Esc>
imap kk <Esc>
imap jk <Esc>
imap kj <Esc>
"" works for Visual Mode
vnoremap v <Esc>

"Quick zz for Insert Mode and Replace Mode
imap zz <Esc><Esc>zza

" Visual navigation
"" Have j and k navigate visual lines rather than logical ones (count in line wrap)
"" since mainly editing Markdown in Obsidian Live Preview
nmap j gj
nmap k gk

" Quick new line insertion under Normal Mode
nmap <A-o> mao<Esc>`a

" Surrounds
"" since Obsidian's Vim mode doesn't support surround.vim,
"" need do some workaround using provdided Vimrc Support's functionalities
""" commands def (sorted by calling methods: jscommand and obcommand)
exmap boldSel jscommand { editor.setSelections([selection]); this.app.commands.commands['editor:toggle-bold'].editorCallback(editor) }
exmap italicSel jscommand { editor.setSelections([selection]); this.app.commands.commands['editor:toggle-italics'].editorCallback(editor) }
exmap codeSel jscommand { editor.setSelections([selection]); this.app.commands.commands['editor:toggle-code'].editorCallback(editor) }
exmap strikeSel jscommand { editor.setSelections([selection]); this.app.commands.commands['editor:toggle-strikethrough'].editorCallback(editor) }
exmap mdLkSel jscommand { editor.setSelections([selection]); this.app.commands.commands['editor:insert-link'].editorCallback(editor) }
exmap blockCommentSel jscommand { editor.setSelections([selection]); const f = editor.getCursor('from'), t = editor.getCursor('to'); const s0 = f.line; let e0 = t.line; if (t.ch === 0 && e0 > s0) e0--; let p = -1, q = -1; for (let i = s0 - 1; i >= 0; i--) { const v = editor.getLine(i).trim(); if (v === '<!---') { p = i; break; } if (v === '--->') break; } for (let i = e0 + 1; i < editor.lineCount(); i++) { const v = editor.getLine(i).trim(); if (v === '--->') { q = i; break; } if (v === '<!---') break; } if (p >= 0 && q >= 0) { if (q === editor.lineCount() - 1) editor.replaceRange('', { line: q - 1, ch: editor.getLine(q - 1).length }, { line: q, ch: editor.getLine(q).length }); else editor.replaceRange('', { line: q, ch: 0 }, { line: q + 1, ch: 0 }); editor.replaceRange('', { line: p, ch: 0 }, { line: p + 1, ch: 0 }); editor.setCursor({ line: p, ch: 0 }); } else { const a = { line: s0, ch: 0 }, b = { line: e0, ch: editor.getLine(e0).length }; editor.replaceRange('<!---\n' + editor.getRange(a, b) + '\n--->', a, b); editor.setCursor({ line: e0 + 2, ch: 3 }); } }
exmap inlineCommentSel surround %% %%
exmap parenSel surround ( )
exmap bracketSel surround [ ]
exmap curlySel surround { }
exmap wikiLkSel surround [[ ]]
exmap angleSel surround < >
exmap inlineMathSel surround $ $
exmap blockMathSel surround $$ $$
exmap doubleQuoteSel surround " "
exmap singleQuoteSel surround ' '
exmap underlineSel surround <u> </u>
""" Not-so-mnemonic key mappings for Visual Mode (sorted by formatting categories)
vmap <C-q> :boldSel<CR>vvwb
vmap <C-e> :italicSel<CR>vvwb
vmap <C-r> :underlineSel<CR>vvwb
vmap <C-w> :strikeSel<CR>vvwb
vmap <C-`> :codeSel<CR>vvwb
vmap <C-m> :inlineMathSel<CR>
vmap <C-n> :blockMathSel<CR>
vmap <C-l> :wikiLkSel<CR>ll
vmap <C-k> :mdLkSel<CR>hpe
vmap <C-5> :inlineCommentSel<CR>
vmap <C-/> :blockCommentSel<CR>
vmap <C-9> :parenSel<CR>
vmap <C-0> :bracketSel<CR>
vmap <C--> :curlySel<CR>
vmap <C-.> :angleSel<CR>
vmap <C-;> :singleQuoteSel<CR>
vmap <C-'> :doubleQuoteSel<CR>
""" Not-so-mnemonic key mappings for Insert Mode
imap <C-q> <Esc><Esc>hviw<C-q>A
imap <C-e> <Esc><Esc>hviw<C-e>A
imap <C-w> <Esc><Esc>hviw<C-w>A
imap <C-r> <Esc><Esc>hviw<C-r>A
imap <C-`> <Esc><Esc>hviw:codeSel<CR>vvwba
imap <C-/> <Esc>:blockCommentSel<CR>a

" Yank to system clipboard
set clipboard=unnamed
