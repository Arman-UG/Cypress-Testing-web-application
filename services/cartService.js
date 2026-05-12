export class CartService {
  constructor() {
    this.cartKey = "cart_items";
  }

  getCart() {
    if (typeof window === "undefined") return [];
    const cart = localStorage.getItem(this.cartKey);
    return cart ? JSON.parse(cart) : [];
  }

  addItem(product, quantity = 1) {
    if (typeof window === "undefined") return;
    const cart = this.getCart();
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity,
      });
    }

    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  removeItem(productId) {
    if (typeof window === "undefined") return;
    const cart = this.getCart();
    const filtered = cart.filter((item) => item.id !== productId);
    localStorage.setItem(this.cartKey, JSON.stringify(filtered));
  }

  updateQuantity(productId, quantity) {
    if (typeof window === "undefined") return;
    const cart = this.getCart();
    const item = cart.find((item) => item.id === productId);

    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeItem(productId);
      } else {
        localStorage.setItem(this.cartKey, JSON.stringify(cart));
      }
    }
  }

  clearCart() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(this.cartKey);
  }

  getTotal() {
    const cart = this.getCart();
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  getItemCount() {
    const cart = this.getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
  }
}

export const cartService = new CartService();
