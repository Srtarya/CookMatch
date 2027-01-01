<script setup lang="ts">
import { ref } from 'vue'
import { signInAsGuest, signInWithGoogle, type User } from '../services/auth'

const emit = defineEmits<{ (e: 'signed-in', user: User): void }>()
const connecting = ref(false)

async function google() {
  connecting.value = true
  const user = await signInWithGoogle()
  emit('signed-in', user)
}
</script>

<template>
  <main class="login">
    <p class="logo">🧺</p>
    <h1>CookMatch</h1>
    <p class="subtitle">¿Qué te apetece comer hoy?<br />Dime qué tienes en casa y te ordeno tus recetas por lo que ya puedes cocinar.</p>

    <button class="btn-google" :disabled="connecting" @click="google">
      <span class="g" aria-hidden="true">G</span>
      {{ connecting ? 'Conectando…' : 'Continuar con Google' }}
    </button>
    <button class="btn-secondary" @click="emit('signed-in', signInAsGuest())">Entrar como invitada</button>

    <p class="note">Versión de prototipo: el login es simulado y no pide ninguna contraseña. El acceso real con Google llegará en la v2.</p>
  </main>
</template>

<style scoped>
.login {
  max-width: 420px;
  margin: 0 auto;
  padding: 64px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.logo { font-size: 4rem; margin: 0; }
.btn-google {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: var(--warm-white);
  border: 1.5px solid var(--line);
  border-radius: 999px;
  padding: 16px 24px;
  font-weight: 800;
  font-size: 1.05rem;
  color: var(--brown);
}
.g {
  font-weight: 900;
  background: linear-gradient(90deg, #4285f4, #ea4335, #fbbc05, #34a853);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 1.3rem;
}
.note { color: var(--brown-soft); font-size: 0.9rem; }
</style>
