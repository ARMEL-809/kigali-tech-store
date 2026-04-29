<script setup>
import { ref, onMounted } from "vue"
import { getProducts } from "../services/api"
import { useCartStore } from "../stores/cart"

const products = ref([])
const loading = ref(true)
const cart = useCartStore()

onMounted(async () => {
  try {
    products.value = await getProducts()
  } catch (err) {
    console.log("Error loading products:", err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container">
    <h2>Products</h2>

    <p v-if="loading">Loading products...</p>

    <div v-else class="products">
      <div v-for="p in products" :key="p.id" class="card">
        
        <img :src="p.image" alt="product" />

        <h3>{{ p.title }}</h3>

        <p class="price">${{ p.price }}</p>

        <button @click="cart.addToCart(p)">
          Add to Cart
        </button>

      </div>
    </div>
  </div>
</template>