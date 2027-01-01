<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import LoginView from './views/LoginView.vue'
import PantryView from './views/PantryView.vue'
import RecipesView from './views/RecipesView.vue'
import CookView from './views/CookView.vue'
import { recipes } from './data/recipes'
import { currentUser, signOut, type User } from './services/auth'
import { cookingSession, endCookingSession, startCookingSession } from './services/cooking'

type Screen = 'pantry' | 'recipes' | 'cook'

const user = ref<User | null>(currentUser())
const screen = ref<Screen>('pantry')
const cookHint = ref(false)
const recipesTab = ref<'suggested' | 'favorites' | 'cooked'>('suggested')
const recipesKey = ref(0)

const cookingRecipe = computed(() => recipes.find((r) => r.id === cookingSession.recipeId) ?? null)

// Cada pantalla principal empieza arriba del todo: ninguna navegación
// (despensa → recetas, recetas → cocina, salir, entrar…) hereda el scroll anterior.
watch([screen, user], async () => {
  await nextTick()
  window.scrollTo({ top: 0, left: 0 })
})

function startCooking(recipeId: string) {
  startCookingSession(recipeId)
  screen.value = 'cook'
}

// Salir arriba en el detalle: único reinicio junto a terminar de cocinar.
function exitCooking() {
  endCookingSession()
  screen.value = 'recipes'
}

function showCooked() {
  endCookingSession()
  recipesTab.value = 'cooked'
  recipesKey.value += 1
  screen.value = 'recipes'
}

function openCook() {
  if (cookingRecipe.value) screen.value = 'cook'
  else { cookHint.value = true; screen.value = 'recipes'; setTimeout(() => (cookHint.value = false), 3500) }
}

function logout() {
  signOut()
  user.value = null
  screen.value = 'pantry'
  endCookingSession()
}
</script>

<template>
  <LoginView v-if="!user" @signed-in="user = $event" />

  <div v-else class="app">
    <header class="header">
      <strong>🧺 CookMatch</strong>
      <span class="user">
        {{ user.name }}
        <button @click="logout">Salir</button>
      </span>
    </header>

    <PantryView v-if="screen === 'pantry'" @see-recipes="screen = 'recipes'" />
    <p v-if="cookHint && screen === 'recipes'" class="cook-hint" role="status">Elige una receta y pulsa «Cocinar esta» para entrar en modo cocina.</p>
    <RecipesView v-if="screen === 'recipes'" :key="recipesKey" :initial-tab="recipesTab" @cook="startCooking" />
    <CookView
      v-else-if="screen === 'cook' && cookingRecipe"
      :recipe="cookingRecipe"
      @exit="exitCooking"
      @done="showCooked"
    />

    <nav class="bottom-nav" aria-label="Principal">
      <button :class="{ active: screen === 'pantry' }" @click="screen = 'pantry'">🧺 Despensa</button>
      <button :class="{ active: screen === 'recipes' }" @click="recipesTab = 'suggested'; recipesKey += 1; screen = 'recipes'">🔎 Recetas</button>
      <button :class="{ active: screen === 'cook', muted: !cookingRecipe }" :aria-disabled="!cookingRecipe" title="Elige una receta para cocinar" @click="openCook">👩‍🍳 Cocina</button>
    </nav>
  </div>
</template>

<style scoped>
.cook-hint { background: var(--warm-white); border: 1.5px solid var(--orange-soft); border-radius: 999px; padding: 12px 18px; font-weight: 700; color: var(--orange-dark); }
.bottom-nav button.muted { opacity: 0.55; }
</style>
