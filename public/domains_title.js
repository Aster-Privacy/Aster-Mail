(function () {
  if (!/^(\/u\/\d+)?\/domains(\/|$)/.test(window.location.pathname)) return;
  document.title = "Aster Domains";
  var icon = document.createElement("link");
  icon.rel = "icon";
  icon.type = "image/png";
  icon.href = "/aster_domains_favicon.png";
  icon.setAttribute("data-domains-boot", "");
  document.head.appendChild(icon);
})();
