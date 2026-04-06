/**
 * NewPhone — lógica mínima de prototipo (localStorage).
 * Sin backend; solo para demostrar interacción en el mockup.
 */
(function () {
  const CART_KEY = "newphone_cart";
  const FAV_KEY = "newphone_favorites";

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  window.NewPhoneStore = {
    getCart() {
      return readJson(CART_KEY, []);
    },
    setCart(items) {
      writeJson(CART_KEY, items);
      window.dispatchEvent(new CustomEvent("newphone:cart"));
    },
    addToCart(item) {
      const cart = this.getCart();
      const i = cart.findIndex(
        (x) => x.id === item.id && x.variant === item.variant
      );
      if (i >= 0) cart[i].qty += item.qty || 1;
      else cart.push({ ...item, qty: item.qty || 1 });
      this.setCart(cart);
    },
    updateQty(id, variant, qty) {
      let cart = this.getCart();
      const i = cart.findIndex((x) => x.id === id && x.variant === variant);
      if (i < 0) return;
      if (qty < 1) cart = cart.filter((_, j) => j !== i);
      else cart[i].qty = qty;
      this.setCart(cart);
    },
    removeLine(id, variant) {
      this.setCart(
        this.getCart().filter((x) => !(x.id === id && x.variant === variant))
      );
    },
    cartTotal() {
      return this.getCart().reduce((s, x) => s + x.price * x.qty, 0);
    },
    getFavorites() {
      return readJson(FAV_KEY, []);
    },
    toggleFavorite(id) {
      const fav = this.getFavorites();
      const j = fav.indexOf(id);
      if (j >= 0) fav.splice(j, 1);
      else fav.push(id);
      writeJson(FAV_KEY, fav);
      window.dispatchEvent(new CustomEvent("newphone:fav"));
      return fav.includes(id);
    },
    isFavorite(id) {
      return this.getFavorites().includes(id);
    },
  };
})();
