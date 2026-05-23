// Shopping Cart Management
const Cart = {
  getItems() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  },
  
  setItems(items) {
    localStorage.setItem('cart', JSON.stringify(items));
  },
  
  addItem(menu, quantity = 1, notes = '') {
    console.log('Cart.addItem called with:', { menu, quantity, notes });
    const items = this.getItems();
    const existingIndex = items.findIndex(item => item.menu.id === menu.id);
    
    if (existingIndex >= 0) {
      items[existingIndex].quantity += quantity;
      if (notes) {
        items[existingIndex].notes = notes;
      }
      console.log('Updated existing item:', items[existingIndex]);
    } else {
      items.push({
        menu,
        quantity,
        notes
      });
      console.log('Added new item to cart');
    }
    
    this.setItems(items);
    this.updateCartCount();
    console.log('Cart updated. Total items:', this.getCount());
  },
  
  removeItem(menuId) {
    const items = this.getItems();
    const filtered = items.filter(item => item.menu.id !== menuId);
    this.setItems(filtered);
    this.updateCartCount();
  },
  
  updateQuantity(menuId, quantity) {
    const items = this.getItems();
    const item = items.find(item => item.menu.id === menuId);
    
    if (item) {
      item.quantity = quantity;
      if (quantity <= 0) {
        this.removeItem(menuId);
      } else {
        this.setItems(items);
      }
    }
    
    this.updateCartCount();
  },
  
  clear() {
    localStorage.removeItem('cart');
    this.updateCartCount();
  },
  
  getTotal() {
    const items = this.getItems();
    return items.reduce((total, item) => {
      return total + (item.menu.price * item.quantity);
    }, 0);
  },
  
  getCount() {
    const items = this.getItems();
    return items.reduce((count, item) => count + item.quantity, 0);
  },
  
  updateCartCount() {
    const countElements = document.querySelectorAll('.cart-count');
    const count = this.getCount();
    
    countElements.forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline' : 'none';
    });
  }
};

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateCartCount();
});
