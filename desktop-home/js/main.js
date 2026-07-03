// footer email forma
(function () {
  var form = document.querySelector(".footer__form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = form.querySelector(".footer__input");
    if (input && input.value.trim()) {
      input.value = "";
    }
  });
})();
