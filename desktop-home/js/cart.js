// kalata - localStorage da fanjara (კალათა, ფანჯარა)
(function () {
  var CART_KEY = "audiophile-cart";
  var SHIPPING = 50; // gadatana

  var cartBtn = document.querySelector(".header__cart");
  var countEl = document.querySelector(".header__cart-count");
  var foni = document.querySelector("[data-kalata-foni]");
  var fanjara = document.querySelector("[data-kalata-fanjara]");
  var dropdownItems = document.querySelector("[data-kalata-nivtebi]");
  var dropdownTotal = document.querySelector("[data-kalata-jami]");
  var dropdownCount = document.querySelector(".kalata-fanjara__satauri [data-kalata-raodenoba]");
  var checkoutBtn = document.querySelector("[data-kalata-gadakhda]");
  var checkoutForm = document.querySelector("[data-gadakhda-forma]");
  var checkoutSummary = document.querySelector("[data-gadakhda-sia]");
  var checkoutSubtotal = document.querySelector("[data-gadakhda-kvejami]");
  var checkoutGrand = document.querySelector("[data-gadakhda-jami]");
  var shekveta = document.querySelector("[data-shekveta]");
  var emoneyFields = document.querySelector("[data-emoney-fields]");

  var productsBySlug = {};
  var kalata = loadCart();

  // localStorage dan amoge
  function loadCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  // shecvala da axali gaxsena
  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(kalata));
    render();
  }

  function formatPrice(value) {
    return "$ " + value.toLocaleString("en-US");
  }

  // ramdeni produqti aqvs kalatashi
  function cartCount() {
    var total = 0;
    for (var i = 0; i < kalata.length; i++) {
      total += kalata[i].quantity;
    }
    return total;
  }

  // produqtebis jami fasi
  function cartSubtotal() {
    var total = 0;
    for (var i = 0; i < kalata.length; i++) {
      var p = productsBySlug[kalata[i].slug];
      if (p) total += p.price * kalata[i].quantity;
    }
    return total;
  }

  // + da - bichebi
  function buildQuantityControls(slug, quantity) {
    var minus = (window.ProduqtisMowmoba && window.ProduqtisMowmoba.ICON_MINUS) || "−";
    var plus = (window.ProduqtisMowmoba && window.ProduqtisMowmoba.ICON_PLUS) || "+";
    return (
      '<div class="quantity" data-quantity data-slug="' +
      slug +
      '">' +
      '<button class="quantity__btn" type="button" data-qty-minus aria-label="Decrease quantity">' +
      minus +
      "</button>" +
      '<span class="quantity__value">' +
      quantity +
      "</span>" +
      '<button class="quantity__btn" type="button" data-qty-plus aria-label="Increase quantity">' +
      plus +
      "</button></div>"
    );
  }

  // erovnuli nivti fanjarashi
  function buildCartItemMarkup(item, product) {
    return (
      '<article class="kalata-nivti" data-kalata-nivti data-slug="' +
      item.slug +
      '">' +
      '<img class="kalata-nivti__thumb" src="' +
      product.image +
      '" alt="" width="64" height="64" />' +
      "<div>" +
      '<h3 class="kalata-nivti__saxeli">' +
      (product.shortName || product.name) +
      "</h3>" +
      '<p class="kalata-nivti__fasi">' +
      formatPrice(product.price) +
      "</p>" +
      buildQuantityControls(item.slug, item.quantity) +
      "</div>" +
      '<button class="kalata-nivti__washla" type="button" data-remove-item>Remove</button>' +
      "</article>"
    );
  }

  // fanjarashi produqtebis sia
  function renderItemsList(container, emptyText) {
    if (!container) return;
    if (!kalata.length) {
      container.innerHTML = '<p class="kalata-fanjara__tsari">' + emptyText + "</p>";
      return;
    }
    var html = "";
    for (var i = 0; i < kalata.length; i++) {
      var item = kalata[i];
      var p = productsBySlug[item.slug];
      if (p) html += buildCartItemMarkup(item, p);
    }
    container.innerHTML = html;
  }

  // checkout gverdze jami
  function renderCheckoutSummary() {
    if (!checkoutSummary) return;
    if (!kalata.length) {
      checkoutSummary.innerHTML = '<p class="kalata-fanjara__tsari">Your cart is empty.</p>';
      if (checkoutSubtotal) checkoutSubtotal.textContent = formatPrice(0);
      if (checkoutGrand) checkoutGrand.textContent = formatPrice(SHIPPING);
      return;
    }

    var html = "";
    for (var i = 0; i < kalata.length; i++) {
      var item = kalata[i];
      var p = productsBySlug[item.slug];
      if (!p) continue;
      html +=
        '<div class="checkout-summary__item"><span>' +
        formatPrice(p.price) +
        " x " +
        item.quantity +
        '</span><strong>' +
        (p.shortName || p.name) +
        "</strong></div>";
    }
    checkoutSummary.innerHTML = html;

    var subtotal = cartSubtotal();
    if (checkoutSubtotal) checkoutSubtotal.textContent = formatPrice(subtotal);
    if (checkoutGrand) checkoutGrand.textContent = formatPrice(subtotal + SHIPPING);
  }

  // axalig gaxsena - badge, jami, sia
  function render() {
    var subtotal = cartSubtotal();
    var count = cartCount();

    if (countEl) {
      countEl.textContent = String(count);
      countEl.dataset.kalataRaodenoba = String(count);
    }
    if (dropdownCount) dropdownCount.textContent = String(count);
    if (checkoutBtn) {
      if (count === 0) checkoutBtn.classList.add("btn--disabled");
      else checkoutBtn.classList.remove("btn--disabled");
    }
    if (dropdownTotal) dropdownTotal.textContent = formatPrice(subtotal);

    renderItemsList(dropdownItems, "Your cart is empty.");
    renderCheckoutSummary();
  }

  // fanjaris gaxsna
  function openCart() {
    if (!foni || !fanjara) return;
    foni.classList.add("is-open");
    fanjara.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  // fanjaris daxurva
  function closeCart() {
    if (!foni || !fanjara) return;
    foni.classList.remove("is-open");
    fanjara.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  // produqtis damateba kalatashi
  function addItem(slug, quantity) {
    quantity = quantity || 1;
    if (quantity < 1) quantity = 1;

    var existing = null;
    for (var i = 0; i < kalata.length; i++) {
      if (kalata[i].slug === slug) {
        existing = kalata[i];
        break;
      }
    }

    if (existing) existing.quantity += quantity;
    else kalata.push({ slug: slug, quantity: quantity });

    saveCart();
  }

  // raodenobis shecvla, 0 tu aris washla
  function setQuantity(slug, quantity) {
    if (quantity <= 0) {
      var next = [];
      for (var i = 0; i < kalata.length; i++) {
        if (kalata[i].slug !== slug) next.push(kalata[i]);
      }
      kalata = next;
    } else {
      for (var j = 0; j < kalata.length; j++) {
        if (kalata[j].slug === slug) {
          kalata[j].quantity = quantity;
          break;
        }
      }
    }
    saveCart();
  }

  // produqtis washla kalatidan
  function removeItem(slug) {
    var next = [];
    for (var i = 0; i < kalata.length; i++) {
      if (kalata[i].slug !== slug) next.push(kalata[i]);
    }
    kalata = next;
    saveCart();
  }

  // json produqtebi obieqtad
  function normalizeProducts(list) {
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var D = window.ProduqtisMowmoba;
      productsBySlug[p.slug] = {
        slug: p.slug,
        name: p.name,
        shortName: p.name.replace(/ Headphones| Speaker| Wireless Earphones/g, ""),
        price: p.price,
        image: D ? D.asset(p.image.desktop) : p.image.desktop.replace(/^\//, "").replace(/^\.\//, ""),
      };
    }
  }

  // produktis gverdze add to cart
  function bindProductPage() {
    var addBtn = document.querySelector("[data-add-to-cart]");
    if (!addBtn || addBtn.dataset.bound) return;
    addBtn.dataset.bound = "true";

    var slug = addBtn.dataset.slug;
    var qtyEl = document.querySelector("[data-product-qty] .quantity__value");

    var minusBtns = document.querySelectorAll("[data-product-qty] [data-qty-minus]");
    for (var i = 0; i < minusBtns.length; i++) {
      minusBtns[i].addEventListener("click", function () {
        var val = Math.max(1, Number(qtyEl.textContent) - 1);
        qtyEl.textContent = String(val);
      });
    }

    var plusBtns = document.querySelectorAll("[data-product-qty] [data-qty-plus]");
    for (var j = 0; j < plusBtns.length; j++) {
      plusBtns[j].addEventListener("click", function () {
        qtyEl.textContent = String(Number(qtyEl.textContent) + 1);
      });
    }

    addBtn.addEventListener("click", function () {
      addItem(slug, Number(qtyEl.textContent));
      openCart();
    });
  }

  // fanjarashi + - da remove
  document.addEventListener("click", function (e) {
    var minus = e.target.closest("[data-qty-minus]");
    var plus = e.target.closest("[data-qty-plus]");
    var removeBtn = e.target.closest("[data-remove-item]");
    var qtyWrap = e.target.closest("[data-quantity]");

    if (minus && qtyWrap) {
      var valEl = qtyWrap.querySelector(".quantity__value");
      setQuantity(qtyWrap.dataset.slug, Number(valEl.textContent) - 1);
    }

    if (plus && qtyWrap) {
      var valEl2 = qtyWrap.querySelector(".quantity__value");
      setQuantity(qtyWrap.dataset.slug, Number(valEl2.textContent) + 1);
    }

    if (removeBtn) {
      var item = e.target.closest("[data-kalata-nivti]");
      if (item) removeItem(item.dataset.slug);
    }
  });

  // kalatis iconze click
  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      if (fanjara && fanjara.classList.contains("is-open")) closeCart();
      else openCart();
    });
  }

  if (foni) foni.addEventListener("click", closeCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function (e) {
      if (cartCount() === 0) e.preventDefault();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeCart();
  });

  // checkout forma da shekveta
  if (checkoutForm) {
    function setPaymentFields(payment) {
      if (!emoneyFields) return;
      var isEmoney = payment === "emoney";
      emoneyFields.hidden = !isEmoney;
      var inputs = emoneyFields.querySelectorAll("input");
      for (var i = 0; i < inputs.length; i++) {
        if (isEmoney) inputs[i].setAttribute("required", "");
        else inputs[i].removeAttribute("required");
      }
    }

    var paymentInputs = checkoutForm.querySelectorAll('input[name="payment"]');
    for (var p = 0; p < paymentInputs.length; p++) {
      paymentInputs[p].addEventListener("change", function () {
        if (this.checked) setPaymentFields(this.value);
      });
    }
    setPaymentFields("emoney");

    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      var required = checkoutForm.querySelectorAll("[required]");
      for (var r = 0; r < required.length; r++) {
        var field = required[r];
        field.classList.remove("error");
        var err = field.parentElement.querySelector(".error-msg");
        if (err) err.remove();
        if (!field.value.trim()) {
          valid = false;
          field.classList.add("error");
          var msg = document.createElement("span");
          msg.className = "error-msg";
          msg.textContent = "This field is required";
          field.parentElement.appendChild(msg);
        }
      }

      if (!valid || !kalata.length) return;

      if (shekveta) {
        var summaryEl = shekveta.querySelector("[data-shekveta-jami]");
        if (summaryEl) {
          summaryEl.innerHTML =
            "<p><span>Grand Total</span><span>" + formatPrice(cartSubtotal() + SHIPPING) + "</span></p>";
        }
        shekveta.classList.add("is-open");
      }

      kalata = [];
      saveCart();
      checkoutForm.reset();
      if (emoneyFields) emoneyFields.hidden = true;
    });

    var closeModalBtn = document.querySelector("[data-shekveta-daxurva]");
    if (closeModalBtn && shekveta) {
      closeModalBtn.addEventListener("click", function () {
        shekveta.classList.remove("is-open");
      });
    }
  }

  window.Kalata = { bindProductPage: bindProductPage };

  function init() {
    var load = window.ProduqtisMowmoba
      ? window.ProduqtisMowmoba.loadProducts()
      : Promise.resolve(window.ProduqtisSia || []);

    load
      .then(function (list) {
        normalizeProducts(list);
        render();
        bindProductPage();
      })
      .catch(function () {
        render();
      });
  }

  init();
})();
