<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Recipe } from '../data/types'
import { markCooked, state, toggleFavorite } from '../services/store'
import { cookingSession } from '../services/cooking'
import {
  cancelTimer,
  pauseTimer,
  resumeTimer,
  startTimer,
  timer,
  timerActive,
  timerLabel,
} from '../services/timer'

const props = defineProps<{ recipe: Recipe }>()
const emit = defineEmits<{ (e: 'done'): void; (e: 'exit'): void }>()

// Paso y fin viven en la sesión (services/cooking.ts): navegar a
// Despensa/Recetas y volver por la barra inferior no te devuelve al paso 1.
const index = computed({
  get: () => cookingSession.stepIndex,
  set: (v: number) => { cookingSession.stepIndex = v },
})
const finished = computed({
  get: () => cookingSession.finished,
  set: (v: boolean) => { cookingSession.finished = v },
})
const step = computed(() => props.recipe.steps[index.value])
const isLast = computed(() => index.value === props.recipe.steps.length - 1)
const isFavorite = computed(() => state.favorites.includes(props.recipe.id))

/*
 * Temporizador persistente (services/timer.ts): sigue corriendo al
 * cambiar de tarjeta y el mini indicador de debajo te devuelve a su paso.
 */
const timerHere = computed(
  () => timerActive.value && timer.recipeId === props.recipe.id && timer.stepIndex === index.value,
)
const timerElsewhere = computed(() => timerActive.value && !timerHere.value)
const showMini = computed(() => timerElsewhere.value && !finished.value)
const askReplace = ref(false)

const ownTimerLabel = computed(() => {
  if (timerHere.value) return timer.finished ? '¡Tiempo!' : timerLabel.value
  return `${step.value.timerMinutes} min`
})

function toggleTimer() {
  askReplace.value = false
  if (timerHere.value) {
    if (timer.finished) return startTimer(props.recipe.id, index.value, step.value.timerMinutes ?? 0)
    return timer.running ? pauseTimer() : resumeTimer()
  }
  // Hay un temporizador en otro paso: no se pierde sin avisar.
  if (timerElsewhere.value) {
    askReplace.value = true
    return
  }
  startTimer(props.recipe.id, index.value, step.value.timerMinutes ?? 0)
}

function replaceTimer() {
  askReplace.value = false
  startTimer(props.recipe.id, index.value, step.value.timerMinutes ?? 0)
}

function goToTimerStep() {
  askReplace.value = false
  if (timer.stepIndex !== null && timer.recipeId === props.recipe.id) {
    index.value = timer.stepIndex
  }
}

function go(delta: number) {
  askReplace.value = false
  index.value = Math.min(Math.max(index.value + delta, 0), props.recipe.steps.length - 1)
}

function finish() {
  markCooked(props.recipe.id)
  finished.value = true
}
</script>

<template>
  <section class="cook-view">
    <button class="btn-secondary back" @click="emit('exit')">← Salir</button>
    <div class="hero-wrap">
      <img class="hero" :src="recipe.image" :alt="recipe.imageAlt" />
      <div class="overlay">
        <button
          class="fav"
          :class="{ on: isFavorite }"
          :aria-pressed="isFavorite"
          :aria-label="isFavorite ? 'Quitar de favoritas' : 'Guardar en favoritas'"
          @click="toggleFavorite(recipe.id)"
        >
          <svg class="heart" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <span v-if="recipe.mostCooked" class="badge">★ La más cocinada</span>
      </div>
    </div>
    <h1>{{ recipe.title }}</h1>
    <p class="subtitle">{{ recipe.servings }} raciones · modo cocina paso a paso</p>

    <details class="card ingredients-all">
      <summary>Todos los ingredientes · {{ recipe.servings }} raciones</summary>
      <ul>
        <li v-for="ingredient in recipe.ingredients" :key="ingredient">{{ ingredient }}</li>
      </ul>
      <template v-if="recipe.notes?.length">
        <p v-for="note in recipe.notes" :key="note" class="note">{{ note }}</p>
      </template>
    </details>

    <div v-if="finished" class="card done">
      <p class="big">🎉</p>
      <h2>¡A comer!</h2>
      <p class="subtitle">«{{ recipe.title }}» ha quedado en tus cocinadas. La próxima vez, sus ingredientes te saldrán sugeridos en la despensa.</p>
      <button class="btn-primary" @click="emit('done')">Ver mis cocinadas</button>
    </div>

    <div v-else class="card step-card">
      <div class="step-body">
      <p class="progress">Paso {{ index + 1 }} de {{ recipe.steps.length }}</p>
      <div class="bar"><div :style="{ width: ((index + 1) / recipe.steps.length) * 100 + '%' }" /></div>

      <h2>{{ step.title }}</h2>
      <p class="detail">{{ step.detail }}</p>

      <ul v-if="step.ingredients?.length" class="ingredients">
        <li v-for="ingredient in step.ingredients" :key="ingredient">{{ ingredient }}</li>
      </ul>

      <div class="timer-slot">
        <button v-if="step.timerMinutes" class="timer" :class="{ running: timerHere && timer.running }" @click="toggleTimer">
          ⏱ {{ ownTimerLabel }} · {{ timerHere ? (timer.finished ? 'Otra vez' : timer.running ? 'Pausar' : 'Seguir') : 'Empezar' }}
        </button>
        <button v-if="timerHere && !timer.finished" class="timer-cancel" @click="cancelTimer">Cancelar</button>
      </div>
      <div v-if="askReplace" class="timer-replace" role="alert">
        <p>Ya tienes un temporizador {{ timer.finished ? 'terminado' : `corriendo (${timerLabel})` }} en el paso {{ (timer.stepIndex ?? 0) + 1 }}. Si pones este, aquel se pierde.</p>
        <div class="timer-replace-actions">
          <button class="btn-secondary" @click="goToTimerStep">Ir a ese paso</button>
          <button class="btn-secondary" @click="askReplace = false">Cancelar</button>
          <button class="btn-primary" @click="replaceTimer">Sustituirlo</button>
        </div>
      </div>
      </div>

      <div class="nav">
        <button class="btn-secondary" :disabled="index === 0" @click="go(-1)">← Anterior</button>
        <button v-if="!isLast" class="btn-primary next" @click="go(1)">Siguiente →</button>
        <button v-else class="btn-primary next" @click="finish">Terminar ✓</button>
      </div>
    </div>

    <!-- Mini temporizador: sigue corriendo en otro paso; al tocarlo vuelves a él. -->
    <button v-if="showMini" class="timer-mini" :class="{ done: timer.finished }" @click="goToTimerStep">
      ⏱ Paso {{ (timer.stepIndex ?? 0) + 1 }} · {{ timer.finished ? '¡Tiempo!' : timerLabel }}{{ timer.running ? '' : timer.finished ? '' : ' · en pausa' }} · Volver
    </button>
  </section>
</template>

<style scoped>
.back { margin-bottom: 12px; }
.ingredients-all { padding: 16px 20px; }
.ingredients-all summary { font-weight: 800; color: var(--orange-dark); cursor: pointer; font-size: 1.05rem; }
.ingredients-all ul { margin: 14px 0 4px; padding-left: 22px; line-height: 1.75; font-weight: 600; }
.ingredients-all .note { color: var(--brown-soft); margin: 10px 0 0; }
/* Tamaño fijo también en la cabecera del modo cocina. */
.hero {
  width: 100%;
  height: 320px;
  object-fit: cover;
  object-position: center;
  border-radius: var(--radius);
  display: block;
}
@media (max-width: 679px) {
  .hero { height: 220px; }
}
.progress { color: var(--brown-soft); font-weight: 800; margin: 0 0 8px; }
.bar { height: 8px; background: var(--cream); border-radius: 999px; overflow: hidden; margin-bottom: 20px; }
.bar div { height: 100%; background: var(--orange-soft); transition: width 0.3s; }
.detail { font-size: 1.15rem; line-height: 1.55; }
.ingredients {
  background: var(--cream);
  border-radius: 16px;
  padding: 16px 16px 16px 36px;
  line-height: 1.7;
  font-weight: 600;
}
/* Escritorio: alto fijo de la tarjeta de paso. El temporizador tiene
   su hueco reservado siempre y la navegación queda anclada abajo,
   así el botón Siguiente no se mueve bajo el ratón al cambiar de paso. */
.step-card { display: flex; flex-direction: column; height: 600px; }
.step-body { flex: 1; overflow-y: auto; min-height: 0; }
.timer-slot { height: 76px; display: flex; align-items: center; }
.timer-slot .timer { margin: 0; }
.step-card .nav { margin-top: auto; padding-top: 16px; }

/* Móvil: la tarjeta del paso completa, con sus botones dentro, se
   mantiene abajo de la pantalla en su espacio. Sin alto fijo ni
   blanco reservado dentro: si el paso es largo, la tarjeta crece
   hacia arriba y lo de arriba (foto, ingredientes) se desliza.
   El botón Siguiente queda siempre abajo, en el mismo sitio para
   el pulgar, sin sacar los botones de la tarjeta. */
@media (max-width: 679px) {
  .cook-view {
    display: flex;
    flex-direction: column;
    /* Alto visible menos el padding de .app (16 arriba, 110 abajo
       para la barra inferior): la tarjeta reposa sobre esa zona. */
    min-height: calc(100dvh - 126px);
  }
  .cook-view .back { align-self: flex-start; }
  .step-card { height: auto; margin-top: auto; margin-bottom: 0; }
  .step-body { flex: none; overflow: visible; }
  .timer-slot { height: auto; }
  .timer-slot .timer { margin: 8px 0 4px; }
  .step-card .nav { margin-top: 16px; padding-top: 0; }
}
.hero-wrap { position: relative; }
.overlay {
  position: absolute; inset: 14px 14px auto 14px;
  display: flex; align-items: center; gap: 10px;
}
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
.timer {
  width: 100%;
  border: 1.5px solid var(--orange-soft);
  background: var(--warm-white);
  color: var(--orange-dark);
  border-radius: 999px;
  padding: 16px;
  font-weight: 800;
  font-size: 1.1rem;
  margin: 8px 0 20px;
}
.timer.running { background: var(--cream); }
.timer-cancel {
  border: none; background: none; color: var(--brown-soft);
  font-weight: 700; text-decoration: underline; padding: 8px 4px; flex: none;
}
.timer-slot { gap: 8px; }
.timer-replace {
  background: var(--cream); border: 1.5px solid var(--orange-soft);
  border-radius: 16px; padding: 14px 16px; margin: 8px 0 4px;
}
.timer-replace p { margin: 0 0 12px; font-weight: 600; }
.timer-replace-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.timer-replace-actions button { flex: 1; white-space: nowrap; }
/* Mini indicador debajo de la tarjeta, pegado sobre la barra inferior. */
.timer-mini {
  position: sticky;
  bottom: 96px;
  align-self: center;
  margin: 14px auto 0;
  display: block;
  border: 1.5px solid var(--orange-soft);
  background: var(--warm-white);
  color: var(--orange-dark);
  border-radius: 999px;
  padding: 10px 18px;
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow: 0 4px 16px rgba(61, 43, 31, 0.16);
  z-index: 5;
}
.timer-mini.done { background: var(--orange); color: #fff; border-color: var(--orange); }
.nav { display: flex; gap: 12px; align-items: stretch; }
.nav .next { flex: 1; }
.done { text-align: center; }
.done .big { font-size: 3.5rem; margin: 8px 0; }
</style>
