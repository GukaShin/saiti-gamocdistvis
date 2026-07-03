// mtavari gverdis hero da zx9 teqstebi json dan
(function () {
  var D = window.ProduqtisMowmoba;
  if (!D) return;

  var mtavari = document.querySelector("[data-mtavari]");
  var zx9Block = document.querySelector("[data-mtavari-zx9]");

  D.loadProducts().then(function (products) {
    var heroProduct = D.getBySlug(products, "xx99-mark-two-headphones");
    if (heroProduct && mtavari) {
      var overline = mtavari.querySelector("[data-mtavari-overline]");
      if (overline && heroProduct.new) overline.textContent = "New Product";

      var titleEl = mtavari.querySelector("[data-mtavari-satauri]");
      if (titleEl) titleEl.innerHTML = D.formatDisplayTitle(heroProduct.name);

      var descEl = mtavari.querySelector("[data-mtavari-agwera]");
      if (descEl) descEl.textContent = heroProduct.description;

      var linkEl = mtavari.querySelector("[data-mtavari-linki]");
      if (linkEl) linkEl.href = D.productUrl(heroProduct.slug);
    }

    var zx9Product = D.getBySlug(products, "zx9-speaker");
    if (zx9Product && zx9Block) {
      var zx9Title = zx9Block.querySelector("[data-mtavari-satauri]");
      if (zx9Title) zx9Title.innerHTML = D.formatDisplayTitle(zx9Product.name);

      var zx9Desc = zx9Block.querySelector("[data-mtavari-agwera]");
      if (zx9Desc) zx9Desc.textContent = zx9Product.description;

      var zx9Link = zx9Block.querySelector("[data-mtavari-linki]");
      if (zx9Link) zx9Link.href = D.productUrl(zx9Product.slug);
    }
  });
})();
