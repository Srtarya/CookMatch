<script setup lang="ts">
import { computed } from 'vue'
import { displayName, state, toggleFavorite, type RecipeMatch } from '../services/store'

const props = defineProps<{ match: RecipeMatch }>()
const emit = defineEmits<{ (e: 'cook', recipeId: string): void }>()

const isFavorite = computed(() => state.favorites.includes(props.match.recipe.id))
const totalMinutes = computed(() =>
  props.match.recipe.steps.reduce((sum, s) => sum + (s.timerMinutes ?? 0), 0),
)
</script>

<template>
  <article class="card recipe">
    <div class="photo">
      <img :src="match.recipe.image" :alt="match.recipe.imageAlt" loading="lazy" />
      <div class="overlay">
        <button
          class="fav"
          :class="{ on: isFavorite }"
          :aria-pressed="isFavorite"
          :aria-label="isFavorite ? 'Quitar de favoritas' : 'Guardar en favoritas'"
          @click="toggleFavorite(match.recipe.id)"
        >
          <svg class="heart" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <span v-if="match.recipe.mostCooked" class="badge">★ La más cocinada</span>
        <span class="match">{{ match.percent }}% match</span>
      </div>
    </div>

    <div class="body">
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
        Te falta: <strong>{{ match.missing.map(displayName).join(', ') }}</strong>
      </p>

      <button class="btn-primary" @click="emit('cook', match.recipe.id)">Cocinar esta →</button>
    </div>
  </article>
</template>

<style scoped>
.recipe { padding: 0; overflow: hidden; height: 100%; display: flex; flex-direction: column; }
/* Tamaño fijo: todas las fotos ocupan exactamente lo mismo,
   sea cual sea el tamaño original de la imagen. */
.photo {
  position: relative;
  flex: none;
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: var(--cream);
}
.photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}
@media (max-width: 679px) {
  .photo { height: 210px; }
}
.overlay {
  position: absolute; inset: 14px 14px auto 14px;
  display: flex; align-items: center; gap: 10px;
}
.body { padding: 20px; flex: 1; display: flex; flex-direction: column; }
.body .btn-primary { margin-top: auto; }
.fav {
  width: 50px; height: 50px; flex: none;
  border-radius: 50%;
  border: none;
  background: rgba(255, 253, 248, 0.95);
  color: var(--brown-soft);
  display: grid;
  place-items: center;
  padding: 0;
  box-shadow: 0 2px 10px rgba(61, 43, 31, 0.18);
}
.fav.on { color: #d94f3d; }
/* Mismo SVG y mismo tamaño en ambos estados: solo cambia el relleno. */
.fav .heart {
  width: 26px; height: 26px; flex: none; display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.fav.on .heart { fill: currentColor; }
.badge {
  background: rgba(255, 247, 234, 0.96);
  color: var(--orange-dark);
  border-radius: 999px;
  padding: 12px 16px;
  font-weight: 800;
  white-space: nowrap;
}
.match {
  margin-left: auto;
  background: var(--orange);
  color: #fff;
  border-radius: 999px;
  padding: 10px 16px;
  font-weight: 800;
  white-space: nowrap;
}
@media (max-width: 420px) {
  .badge { padding: 9px 11px; font-size: 0.85rem; }
  .match { padding: 8px 11px; font-size: 0.85rem; }
  .fav { width: 44px; height: 44px; }
}
.meta { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.meta span {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 6px 12px;
  font-weight: 700;
  font-size: 0.92rem;
}
.bar { height: 8px; background: var(--cream); border-radius: 999px; overflow: hidden; }
.bar div { height: 100%; background: var(--orange-soft); border-radius: 999px; }
.have { font-weight: 700; color: var(--brown-soft); }
.missing { color: var(--brown-soft); }
.missing strong { color: #b4442c; }
</style>
