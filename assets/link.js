// 分享链接、紧急联系人邀请的说明页（/s/、/e/）。
// 链接写法：https://getkeyx.github.io/s/#<id>.<密钥>。# 后面的部分只留在浏览器里，不会发给网站；
// 这个脚本只用它拼出打开 App 的链接，不保存，也不发往任何地方。
(function () {
  var root = document.documentElement;

  function update() {
    var match = /^#([A-Za-z0-9_-]{1,64})\.([A-Za-z0-9_-]{43})$/.exec(location.hash);
    var agent = navigator.userAgent;
    var state = "ready";
    if (!match) {
      state = "broken";
    } else if (!/iPhone|iPad|iPod|Macintosh/.test(agent)) {
      state = "unsupported";
    } else if (/MicroMessenger/i.test(agent)) {
      // 微信里不能打开其他 App
      state = "wechat";
    }
    root.setAttribute("data-state", state);
    var open = document.getElementById("open-in-app");
    if (state === "ready") {
      open.href = "keyx://" + root.getAttribute("data-host") + "/" + match[1] + "#" + match[2];
    } else {
      open.removeAttribute("href");
    }
  }

  document.addEventListener("DOMContentLoaded", update);
  // 在同一个标签页里粘贴了另一条链接
  window.addEventListener("hashchange", update);
})();
