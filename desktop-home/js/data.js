// produqtis monacemebis chamotvirtva - local an api
(function () {
  var API =
    "https://raw.githubusercontent.com/lomsadze123/audiophile-ecommerce-website/refs/heads/master/public/data.json";

  function normalizePath(path) {
    if (typeof path !== "string") return path;
    return path.replace(/^\.\//, "").replace(/^\//, "");
  }

  function normalizeProducts(products) {
    return JSON.parse(JSON.stringify(products), function (_key, value) {
      if (typeof value === "string" && value.indexOf("assets/") !== -1) {
        return normalizePath(value);
      }
      return value;
    });
  }

  function loadProducts() {
    // local faili
    if (window.ProduqtisSia) {
      return Promise.resolve(normalizeProducts(window.ProduqtisSia));
    }

    return fetch(API)
      .then(function (res) {
        if (!res.ok) throw new Error("api ar moxda");
        return res.json();
      })
      .then(normalizeProducts)
      .catch(function () {
        return fetch("js/products-data.json")
          .then(function (res) {
            return res.json();
          })
          .then(normalizeProducts);
      });
  }

  window.ProduqtisMowmoba = {
    loadProducts: loadProducts,
    asset: normalizePath,
    productUrl: function (slug) {
      return "product.html?slug=" + encodeURIComponent(slug);
    },
    formatPrice: function (value) {
      return "$ " + Number(value).toLocaleString("en-US");
    },
    formatDisplayTitle: function (name) {
      return name
        .replace(" Headphones", "<br />Headphones")
        .replace(" Speaker", "<br />Speaker")
        .replace(" Wireless Earphones", "<br />Wireless Earphones")
        .replace(" Earphones", "<br />Earphones");
    },
    getByCategory: function (products, category) {
      return products.filter(function (p) {
        return p.category === category;
      });
    },
    getBySlug: function (products, slug) {
      return products.find(function (p) {
        return p.slug === slug;
      });
    },
    orderBySlugs: function (products, slugs) {
      var D = window.ProduqtisMowmoba;
      return slugs
        .map(function (slug) {
          return D.getBySlug(products, slug);
        })
        .filter(Boolean);
    },
    CATEGORY_SLUGS: {
      headphones: ["xx99-mark-two-headphones", "xx99-mark-one-headphones", "xx59-headphones"],
      speakers: ["zx9-speaker", "zx7-speaker"],
      earphones: ["yx1-earphones"],
    },
    ALSO_LIKE: {
      headphones: ["speakers", "earphones"],
      speakers: ["headphones", "earphones"],
      earphones: ["headphones", "speakers"],
    },
    CATEGORY_LABELS: {
      headphones: "Headphones",
      speakers: "Speakers",
      earphones: "Earphones",
    },
    CATEGORY_LINKS: {
      headphones: "headphones.html",
      speakers: "speakers.html",
      earphones: "earphones.html",
    },
    CATEGORY_THUMBNAILS: {
      headphones: "assets/shared/desktop/image-category-thumbnail-headphones.png",
      speakers: "assets/shared/desktop/image-category-thumbnail-speakers.png",
      earphones: "assets/shared/desktop/image-category-thumbnail-earphones.png",
    },
    ICON_MINUS:
      '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M1 6H11" stroke="currentColor" stroke-width="2"/></svg>',
    ICON_PLUS:
      '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 1V11M1 6H11" stroke="currentColor" stroke-width="2"/></svg>',
  };
})();
