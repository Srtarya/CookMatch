<script setup lang="ts">
import { computed, ref } from 'vue'
import LoginView from './views/LoginView.vue'
import PantryView from './views/PantryView.vue'
import RecipesView from './views/RecipesView.vue'
import CookView from './views/CookView.vue'
import { recipes } from './data/recipes'
import { currentUser, signOut, type User } from './services/auth'

type Screen = 'pantry' | 'recipes' | 'cook'

const user = ref<User | null>(currentUser())
const screen = ref<Screen>('pantry')
const cookingId = ref<string | null>(null)

const cookingRecipe = computed(() => recipes.find((r) => r.id === cookingId.value) ?? null)

function startCooking(recipeId: string) {
  cookingId.value = recipeId
  screen.value = 'cook'
}

function logout() {
  signOut()
  user.value = null
  screen.value = 'pantry'
  cookingId.value = null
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
    <RecipesView v-else-if="screen === 'recipes'" @cook="startCooking" />
    <CookView
      v-else-if="screen === 'cook' && cookingRecipe"
      :recipe="cookingRecipe"
      @exit="screen = 'recipes'"
      @done="screen = 'recipes'"
    />

    <nav class="bottom-nav" aria-label="Principal">
      <button :class="{ active: screen === 'pantry' }" @click="screen = 'pantry'">🧺 Despensa</button>
      <button :class="{ active: screen === 'recipes' }" @click="screen = 'recipes'">🔎 Recetas</button>
      <button :class="{ active: screen === 'cook' }" :disabled="!cookingRecipe" @click="screen = 'cook'">👩‍🍳 Cocina</button>
    </nav>
  </div>
</template>
