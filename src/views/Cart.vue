<script setup>
import { useCartStore } from "../stores/cart"

const cart = useCartStore()
</script>

<template>
  <div>
    <h2>Cart</h2>

    <p v-if="!cart.items || cart.items.length === 0">
      Cart is empty
    </p>

    <div v-else>
      <div v-for="item in cart.items" :key="item.id">
        <h3>{{ item.title }}</h3>

        <button @click="cart.removeFromCart(item.id)">
          Remove
        </button>
      </div>

      <button @click="cart.clearCart()">
        Clear Cart
      </button>
    </div>
  </div>
</template>