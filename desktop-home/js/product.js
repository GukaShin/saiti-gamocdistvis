// produktis detaluri gverdi 
(function () {
  var root = document.querySelector("[data-produkti-gverdi]");
  var D = window.ProduqtisMowmoba;
  if (!root || !D) return;

  var slug = new URLSearchParams(window.location.search).get("slug");

  var categoryPages = {
    headphones: "headphones.html",
    speakers: "speakers.html",
    earphones: "earphones.html",
  };

  function render(product) {
    var backLink = categoryPages[product.category] || "index.html";

    var featuresHtml = product.features
      .split("\n\n")
      .map(function (p) {
        return "<p>" + p + "</p>";
      })
      .join("");

    var includesHtml = product.includes
      .map(function (row) {
        return (
          '<li><span class="kompleqti__raodenoba">' +
          row.quantity +
          'x</span><span class="kompleqti__item">' +
          row.item +
          "</span></li>"
        );
      })
      .join("");

    var relatedHtml = product.others
      .map(function (item) {
        return (
          '<li class="rekomendebuli-kardi">' +
          '<a href="' +
          D.productUrl(item.slug) +
          '">' +
          '<div class="rekomendebuli-kardi__image-wrap">' +
          '<img class="rekomendebuli-kardi__image" src="' +
          D.asset(item.image.desktop) +
          '" alt="' +
          item.name +
          '" width="120" height="120" />' +
          "</div>" +
          '<h3 class="rekomendebuli-kardi__satauri">' +
          item.name +
          "</h3></a></li>"
        );
      })
      .join("");

    var newBadge = product.new
      ? '<span class="overline product-hero__overline">New Product</span>'
      : "";

    document.title = "Audiophile — " + product.name;

    root.innerHTML =
      '<a href="' +
      backLink +
      '" class="ukana"><img src="assets/shared/desktop/icon-arrow-left.svg" alt="" width="8" height="12" />Go Back</a>' +
      '<section class="product-hero">' +
      '<div class="product-hero__media"><img class="product-hero__image" src="' +
      D.asset(product.image.desktop) +
      '" alt="' +
      product.name +
      '" width="540" height="560" /></div>' +
      '<div class="product-hero__info">' +
      newBadge +
      '<h1 class="product-hero__title">' +
      product.name +
      "</h1>" +
      '<p class="product-hero__description">' +
      product.description +
      "</p>" +
      '<p class="product-hero__price">' +
      D.formatPrice(product.price) +
      "</p>" +
      '<div class="product-actions">' +
      '<div class="quantity" data-product-qty>' +
      '<button class="quantity__btn" type="button" data-qty-minus aria-label="Decrease quantity">' +
      (D.ICON_MINUS || "−") +
      "</button>" +
      '<span class="quantity__value">1</span>' +
      '<button class="quantity__btn" type="button" data-qty-plus aria-label="Increase quantity">' +
      (D.ICON_PLUS || "+") +
      "</button></div>" +
      '<button class="btn btn--primary" type="button" data-add-to-cart data-slug="' +
      product.slug +
      '">Add to Cart</button></div></div></section>' +
      '<section class="kompleqti"><div class="kompleqti__text">' +
      featuresHtml +
      '</div><div class="kompleqti__box"><h2 class="kompleqti__satauri">in the box</h2><ul class="kompleqti__list">' +
      includesHtml +
      "</ul></div></section>" +
      '<section class="suratebis-sia">' +
      '<img class="suratebis-sia__image suratebis-sia__image--1" src="' +
      D.asset(product.gallery.first.desktop) +
      '" alt="" width="635" height="280" />' +
      '<img class="suratebis-sia__image suratebis-sia__image--2" src="' +
      D.asset(product.gallery.second.desktop) +
      '" alt="" width="635" height="280" />' +
      '<img class="suratebis-sia__image suratebis-sia__image--3" src="' +
      D.asset(product.gallery.third.desktop) +
      '" alt="" width="445" height="590" /></section>' +
      '<section class="rekomendebuli-produqtebi"><h2 class="rekomendebuli-produqtebi__satauri">You may also like</h2>' +
      '<ul class="rekomendebuli-produqtebi__grid">' +
      relatedHtml +
      "</ul></section>" +
      '<section class="about"><div class="about__inner">' +
      '<img class="about__image" src="assets/shared/desktop/image-best-gear.jpg" alt="Man wearing headphones" width="540" height="588" />' +
      '<div class="about__content"><h2 class="about__title">Bringing you the <span class="text-primary">best</span> audio gear</h2>' +
      '<p class="about__description">Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>' +
      "</div></div></section>";

    if (window.Kalata && window.Kalata.bindProductPage) {
      window.Kalata.bindProductPage();
    }
  }

  D.loadProducts().then(function (products) {
    var product = D.getBySlug(products, slug);
    if (product) render(product);
  });
})();
