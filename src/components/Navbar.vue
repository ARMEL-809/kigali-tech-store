<script setup>
import { useCartStore } from "../stores/cart"

const cart = useCartStore()
</script>

<template>
  <nav class="navbar">
    <h1>KIGALI TECH STORE</h1>

    <router-link to="/">Home</router-link>
    <router-link to="/products">Products</router-link>

   <router-link to="/cart">
  Cart ({{ cart.items?.length ?? 0 }})
</router-link> 

    <router-link to="/login">Login</router-link>
  </nav>
</template>