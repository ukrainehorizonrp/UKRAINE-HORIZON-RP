(function () {
  try {
    if (sessionStorage.getItem("autoReloadedOnce")) return;
    sessionStorage.setItem("autoReloadedOnce", "1");
  } catch (e) { return; }
  window.__willReload = true;
  location.reload();
})();
