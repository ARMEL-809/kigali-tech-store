import { defineStore } from "pinia"

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null
  }),

  actions: {
    login(email) {
      this.user = email
    },

    logout() {
      this.user = null
    }
  }
})