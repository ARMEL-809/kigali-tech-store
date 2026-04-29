import { defineStore } from "pinia"

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: []   // MUST always exist
  }),

  actions: {
    addToCart(product) {
      this.items.push(product)
    },

    removeFromCart(id) {
      this.items = this.items.filter(item => item.id !== id)
    },

    clearCart() {
      this.items = []
    }
  }
})