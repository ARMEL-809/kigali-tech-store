<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const email = ref("")
const password = ref("")
const error = ref("")

const login = () => {
  if (!email.value || !password.value) {
    error.value = "Please fill in all fields"
    return
  }

  // Fake login (frontend only)
  localStorage.setItem("user", email.value)

  router.push("/")
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        v-model="email"
      />

      <input
        type="password"
        placeholder="Password"
        v-model="password"
      />

      <p v-if="error" class="error">{{ error }}</p>

      <button @click="login">Login</button>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70vh;
}

.login-card {
  width: 350px;
  padding: 30px;
  background: white;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

button {
  padding: 10px;
  border: none;
  background: #3498db;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #2980b9;
}

.error {
  color: red;
  font-size: 14px;
}
</style>