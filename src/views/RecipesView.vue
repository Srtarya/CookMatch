<script setup lang="ts">
import { computed, ref } from 'vue'
import RecipeCard from '../components/RecipeCard.vue'
import { recipes } from '../data/recipes'
import { matchOf, state, suggestedRecipes } from '../services/store'

const props = defineProps<{ initialTab?: Tab }>()
const emit = defineEmits<{ (e: 'cook', recipeId: string): void }>()

type Tab = 'suggested' | 'favorites' | 'cooked'
const tab = ref<Tab>(props.initialTab ?? 'suggested')

const favorites = computed(() =>
  recipes.filter((r) => state.favorites.includes(r.id)).map(matchOf),
)
const cooked = computed(() =>
  state.cooked
    .map((c) => {
      const recipe = recipes.find((r) => r.id === c.recipeId)
      return recipe ? { match: matchOf(recipe), date: c.date } : null
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x)),
)

const shown = computed(() =>
  tab.value === 'suggested' ? suggestedRecipes.value : tab.value === 'favorites' ? favorites.value : cooked.value.map((c) => c.match),
)
</script>

<template>
  <section>
    <h1>Recetas</h1>
    <p class="subtitle">Ordenadas por lo que ya tienes en casa.</p>

    <div class="tabs" role="tablist">
      <button :class="{ active: tab === 'suggested' }" @click="tab = 'suggested'">Sugeridas</button>
      <button :class="{ active: tab === 'favorites' }" @click="tab = 'favorites'">
        ♡ Favoritas ({{ state.favorites.length }})
      </button>
      <button :class="{ active: tab === 'cooked' }" @click="tab = 'cooked'">
        Cocinadas ({{ state.cooked.length }})
      </button>
    </div>

    <p v-if="shown.length === 0" class="card subtitle">
      <template v-if="tab === 'favorites'">Aún no tienes favoritas. Toca el corazón de una receta para guardarla aquí.</template>
      <template v-else-if="tab === 'cooked'">Aún no has cocinado nada con CookMatch. Tu historial aparecerá aquí.</template>
    </p>

    <div class="grid">
      <RecipeCard v-for="match in shown" :key="match.recipe.id" :match="match" @cook="emit('cook', $event)" />
    </div>
  </section>
</template>

<style scoped>
.tabs { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
.tabs button {
  border: 1.5px solid var(--line);
  background: var(--warm-white);
  color: var(--brown-soft);
  border-radius: 999px;
  padding: 12px 18px;
  font-weight: 800;
}
.tabs button.active { background: var(--cream); color: var(--orange-dark); border-color: var(--orange-soft); }
/* Móvil: cada tarjeta tiene el alto de su contenido, sin filas igualadas. */
.grid { display: grid; gap: 20px; align-items: start; grid-auto-rows: auto; }
.grid :deep(.recipe) { margin-bottom: 0; }
/* Escritorio: dos columnas, tarjetas del mismo alto y botón anclado para el ratón. */
@media (min-width: 680px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: stretch; grid-auto-rows: 1fr; }
}
</style>
