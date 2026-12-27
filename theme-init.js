// 初期テーマ適用（描画前のちらつき防止）。
// CSP で script-src 'unsafe-inline' を外すため、index.html のインラインから外部化した。
(function () {
  try {
    if (localStorage.getItem('wpt-theme') !== 'light') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
