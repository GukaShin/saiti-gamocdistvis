// kategoria gverdis produqtebi
(function () {
  var root = document.querySelector("[data-kategoria-produqtebi]");
  if (!root) return;

  var category = document.body.dataset.kategoria;
  if (!category) return;

  var D = window.ProduqtisMowmoba;
  if (!D) return;

  var rekomendebuli = document.querySelector("[data-rekomendebuli-kategoriebi]");

  function buildProductCard(product, index) {
    var reverseClass = index % 2 === 1 ? " produktis-bloki--shebrunebuli" : "";
    var newBadge =
      product.new === true
        ? '<span class="overline produktis-bloki__overline">New Product</span>'
        : "";

    return (
      '<li class="produktis-bloki' +
      reverseClass +
      '">' +
      '<div class="produktis-bloki__media">' +
      '<img class="produktis-bloki__image" src="' +
      D.asset(product.categoryImage.desktop) +
      '" alt="' +
      product.name +
      '" width="540" height="560" />' +
      "</div>" +
      '<div class="produktis-bloki__content">' +
      newBadge +
      '<h2 class="produktis-bloki__satauri">' +
      product.name +
      "</h2>" +
      '<p class="produktis-bloki__agwera">' +
      product.description +
      "</p>" +
      '<a href="' +
      D.productUrl(product.slug) +
      '" class="btn btn--primary">See Product</a>' +
      "</div>" +
      "</li>"
    );
  }

  function buildAlsoLikeCard(cat) {
    var label = D.CATEGORY_LABELS[cat];
    var imageType =
      cat === "headphones" ? "headphones" : cat === "speakers" ? "speakers" : "earphones";

    return (
      '<li class="category-card">' +
      '<img class="category-card__image category-card__image--' +
      imageType +
      '" src="' +
      D.CATEGORY_THUMBNAILS[cat] +
      '" alt="' +
      label +
      '" width="150" height="104" />' +
      '<h3 class="category-card__title">' +
      label +
      "</h3>" +
      '<a href="' +
      D.CATEGORY_LINKS[cat] +
      '" class="category-card__link">Shop<img src="assets/shared/desktop/icon-arrow-right.svg" alt="" width="8" height="12" /></a>' +
      "</li>"
    );
  }

  D.loadProducts().then(function (products) {
    var slugs = D.CATEGORY_SLUGS[category] || [];
    var items = D.orderBySlugs(products, slugs);
    root.innerHTML = items.map(buildProductCard).join("");

    if (rekomendebuli) {
      var alsoLike = D.ALSO_LIKE[category] || [];
      rekomendebuli.innerHTML = alsoLike.map(buildAlsoLikeCard).join("");
    }
  });
})();
