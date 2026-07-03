// mobiluri menu
(function () {
  var openBtn = document.querySelector("[data-menu-gaxsna]");
  var closeBtn = document.querySelector("[data-menu-daxurva]");
  var menu = document.querySelector("[data-mobiluri-menu]");
  var links = document.querySelectorAll("[data-mobiluri-menu] .mobiluri-menu__link");

  if (!openBtn || !menu) return;

  function openMenu() {
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  }

  openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);

  menu.addEventListener("click", function (e) {
    if (e.target === menu) closeMenu();
  });

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", closeMenu);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });
})();
