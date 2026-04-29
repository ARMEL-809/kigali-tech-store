import { defineStore } from 'pinia'

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: []
  }),

  actions: {
    addToWishlist(product) {
      this.items.push(product)
    }
  }
})