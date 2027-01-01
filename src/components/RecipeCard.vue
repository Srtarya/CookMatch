<script setup lang="ts">
import { computed } from 'vue'
import { state, toggleFavorite, type RecipeMatch } from '../services/store'

const props = defineProps<{ match: RecipeMatch }>()
const emit = defineEmits<{ (e: 'cook', recipeId: string): void }>()

const isFavorite = computed(() => state.favorites.includes(props.match.recipe.id))
const totalMinutes = computed(() =>
  props.match.recipe.steps.reduce((sum, s) => sum + (s.timerMinutes ?? 0), 0),
)
</script>

<template>
  <article class="card recipe">
    <div class="top-row">
      <button
        class="fav"
        :class="{ on: isFavorite }"
        :aria-pressed="isFavorite"
        :aria-label="isFavorite ? 'Quitar de favoritas' : 'Guardar en favoritas'"
        @click="toggleFavorite(match.recipe.id)"
      >
        ♥
      </button>
      <span v-if="match.recipe.mostCooked" class="badge">★ La más cocinada</span>
      <span class="match">{{ match.percent }}% match</span>
    </div>

    <h2>{{ match.recipe.title }}</h2>
    <p class="subtitle">{{ match.recipe.summary }}</p>

    <div class="meta">
      <span>🍽 {{ match.recipe.servings }} raciones</span>
      <span>⏱ {{ totalMinutes }} min de cocción</span>
      <span>{{ match.recipe.steps.length }} pasos</span>
    </div>

    <div class="bar"><div :style="{ width: match.percent + '%' }" /></div>
    <p class="have">
      Tienes {{ match.have.length }} de {{ match.recipe.mainIngredients.length }} ingredientes principales
    </p>
    <p v-if="match.missing.length" class="missing">
      Te falta: <strong>{{ match.missing.join(', ') }}</strong>
    </p>

    <button class="btn-primary" @click="emit('cook', match.recipe.id)">Cocinar esta →</button>
  </article>
</template>

<style scoped>
.top-row { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.fav {
  width: 50px; height: 50px;
  border-radius: 50%;
  border: 1.5px solid var(--line);
  background: var(--cream);
  color: var(--brown-soft);
  font-size: 1.4rem;
  line-height: 1;
}
.fav.on { color: #d94f3d; }
.badge {
  background: var(--cream);
  color: var(--orange-dark);
  border-radius: 999px;
  padding: 12px 16px;
  font-weight: 800;
}
.match {
  margin-left: auto;
  background: var(--warm-white);
  border: 1.5px solid var(--orange-soft);
  color: var(--orange-dark);
  border-radius: 999px;
  padding: 10px 16px;
  font-weight: 800;
}
.meta { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.meta span {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 6px 12px;
  font-weight: 700;
  font-size: 0.92rem;
}
.bar {
  height: 8px;
  background: var(--cream);
  border-radius: 999px;
  overflow: hidden;
}
.bar div { height: 100%; background: var(--orange-soft); border-radius: 999px; }
.have { font-weight: 700; color: var(--brown-soft); }
.missing { color: var(--brown-soft); text-transform: capitalize; }
.missing strong { color: #b4442c; }
</style>
