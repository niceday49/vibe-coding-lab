const { ipcRenderer } = require('electron');

// 只做一件事——收到指令時把游標放進對話輸入框，
// 讓接著送出的 Ctrl+V 貼進輸入框，而不是貼到頁面空白處。
// 不讀取對話內容、不下載、不按任何按鈕。（取自 Muse for Windows v0.7.34）
ipcRenderer.on('focus-chat-input', () => {
  const candidates = [...document.querySelectorAll(
    'textarea, [contenteditable="true"], [role="textbox"]')];
  const visible = candidates.filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 80 && r.height > 16 && r.bottom > 0 && r.top < window.innerHeight;
  });
  // The composer sits near the bottom and is usually the widest input.
  visible.sort((a, b) => {
    const ra = a.getBoundingClientRect(); const rb = b.getBoundingClientRect();
    return (rb.bottom - ra.bottom) || (rb.width - ra.width);
  });
  const target = visible[0];
  if (target) {
    target.focus();
    target.click();
    const sel = window.getSelection();
    if (sel && target.isContentEditable) {
      sel.selectAllChildren(target);
      sel.collapseToEnd();
    }
  }
});
