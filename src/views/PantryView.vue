<script setup lang="ts">
import { computed, ref } from 'vue'
import TicketScan from '../components/TicketScan.vue'
import {
  addIngredient,
  displayName,
  normalize,
  pantrySuggestions,
  removeIngredient,
  state,
  suggestedRecipes,
} from '../services/store'

const emit = defineEmits<{ (e: 'see-recipes'): void }>()

const draft = ref('')
const justAdded = ref<Set<string>>(new Set())
const scanning = ref(false)

const suggestions = computed(() => pantrySuggestions())
const bestMatch = computed(() => suggestedRecipes.value[0]?.percent ?? 0)

function flash(names: string[]) {
  justAdded.value = new Set(names.map(normalize))
  setTimeout(() => (justAdded.value = new Set()), 1500)
}

function addFromInput() {
  const name = draft.value.trim()
  if (addIngredient(name)) flash([name])
  draft.value = ''
}

function addSuggestion(name: string) {
  if (addIngredient(name)) flash([name])
}

function onTicketClosed(added: string[]) {
  scanning.value = false
  if (added.length) flash(added)
}
</script>

<template>
  <section>
    <h1>¿Qué te apetece comer hoy?</h1>
    <p class="subtitle">Dime qué tienes en casa y CookMatch te ordena tus recetas por lo que ya puedes cocinar, sin comprar de más.</p>

    <div class="card">
      <div class="card-head">
        <h2>Tu despensa</h2>
        <span class="count">Tienes {{ state.pantry.length }} ingredientes</span>
      </div>
      <p class="subtitle">Escribe lo que tengas en casa y aparecerá aquí mismo.</p>

      <form class="add-row" @submit.prevent="addFromInput">
        <input v-model="draft" type="text" placeholder="Escribe un ingrediente…" aria-label="Escribe un ingrediente" />
        <button class="btn-secondary" type="submit">Añadir</button>
      </form>
      <button class="btn-secondary scan" @click="scanning = true">📷 Escanear ticket</button>

      <h3>Ya tienes en casa</h3>
      <div class="chips">
        <span
          v-for="ingredient in state.pantry"
          :key="ingredient"
          class="chip"
          :class="{ 'just-added': justAdded.has(normalize(ingredient)) }"
        >
          {{ displayName(ingredient) }}
          <button class="remove" :aria-label="`Quitar ${ingredient}`" @click="removeIngredient(ingredient)">×</button>
        </span>
        <p v-if="state.pantry.length === 0" class="subtitle">Tu despensa está vacía. Añade algo o escanea un ticket.</p>
      </div>

      <button class="btn-primary see" @click="emit('see-recipes')">
        Ver recetas sugeridas · mejor match {{ bestMatch }}% →
      </button>
    </div>

    <div class="card suggestions">
      <h2>Toca para añadir</h2>
      <template v-if="suggestions.fromFavorites.length">
        <h3>De tus favoritas</h3>
        <div class="chips">
          <button v-for="s in suggestions.fromFavorites" :key="s.ingredient" class="chip-suggestion" @click="addSuggestion(s.ingredient)">
            + {{ displayName(s.ingredient) }}<small>{{ s.reason }}</small>
          </button>
        </div>
      </template>
      <template v-if="suggestions.fromCooked.length">
        <h3>De recetas que ya cocinaste</h3>
        <div class="chips">
          <button v-for="s in suggestions.fromCooked" :key="s.ingredient" class="chip-suggestion" @click="addSuggestion(s.ingredient)">
            + {{ displayName(s.ingredient) }}<small>{{ s.reason }}</small>
          </button>
        </div>
      </template>
      <template v-if="suggestions.toComplete.length">
        <h3>Para completar recetas</h3>
        <div class="chips">
          <button v-for="s in suggestions.toComplete" :key="s.ingredient" class="chip-suggestion" @click="addSuggestion(s.ingredient)">
            + {{ displayName(s.ingredient) }}<small>{{ s.reason }}</small>
          </button>
        </div>
      </template>
      <p
        v-if="!suggestions.fromFavorites.length && !suggestions.fromCooked.length && !suggestions.toComplete.length"
        class="subtitle"
      >
        Tienes todo lo de tus favoritas y tus cocinadas. 🎉
      </p>
    </div>

    <TicketScan v-if="scanning" @close="onTicketClosed" />
  </section>
</template>

<style scoped>
.card-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.count { color: var(--brown-soft); font-weight: 700; }
.add-row { display: flex; gap: 10px; }
.add-row input {
  flex: 1; min-width: 0;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  padding: 14px 18px;
  background: var(--cream);
  color: var(--brown);
}
.scan { margin-top: 12px; }
h3 { margin: 20px 0 10px; color: var(--brown-soft); }
.see { margin-top: 24px; }
.suggestions { border-style: dashed; }
</style>
