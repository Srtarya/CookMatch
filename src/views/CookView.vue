<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import type { Recipe } from '../data/types'
import { markCooked, state, toggleFavorite } from '../services/store'

const props = defineProps<{ recipe: Recipe }>()
const emit = defineEmits<{ (e: 'done'): void; (e: 'exit'): void }>()

const index = ref(0)
const finished = ref(false)
const step = computed(() => props.recipe.steps[index.value])
const isLast = computed(() => index.value === props.recipe.steps.length - 1)
const isFavorite = computed(() => state.favorites.includes(props.recipe.id))

/* Temporizador del paso actual */
const secondsLeft = ref<number | null>(null)
const running = ref(false)
let interval: ReturnType<typeof setInterval> | undefined

function stopTimer() {
  running.value = false
  if (interval) clearInterval(interval)
  interval = undefined
}

function toggleTimer() {
  if (running.value) return stopTimer()
  if (secondsLeft.value === null || secondsLeft.value === 0) {
    secondsLeft.value = (step.value.timerMinutes ?? 0) * 60
  }
  running.value = true
  interval = setInterval(() => {
    if (secondsLeft.value === null) return stopTimer()
    secondsLeft.value -= 1
    if (secondsLeft.value <= 0) {
      stopTimer()
      beep()
    }
  }, 1000)
}

function beep() {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    osc.frequency.value = 880
    osc.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.6)
  } catch {
    /* sin sonido si el navegador no deja */
  }
}

const timerLabel = computed(() => {
  if (secondsLeft.value === null) return `${step.value.timerMinutes} min`
  const m = Math.floor(secondsLeft.value / 60)
  const s = String(secondsLeft.value % 60).padStart(2, '0')
  return `${m}:${s}`
})

function go(delta: number) {
  stopTimer()
  secondsLeft.value = null
  index.value = Math.min(Math.max(index.value + delta, 0), props.recipe.steps.length - 1)
}

function finish() {
  stopTimer()
  markCooked(props.recipe.id)
  finished.value = true
}

onBeforeUnmount(stopTimer)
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
        <button v-if="step.timerMinutes" class="timer" :class="{ running }" @click="toggleTimer">
          ⏱ {{ timerLabel }} · {{ running ? 'Pausar' : secondsLeft ? 'Seguir' : 'Empezar' }}
        </button>
      </div>
      </div>

      <div class="nav">
        <button class="btn-secondary" :disabled="index === 0" @click="go(-1)">← Anterior</button>
        <button v-if="!isLast" class="btn-primary next" @click="go(1)">Siguiente →</button>
        <button v-else class="btn-primary next" @click="finish">Terminar ✓</button>
      </div>
    </div>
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
.nav { display: flex; gap: 12px; align-items: stretch; }
.nav .next { flex: 1; }
.done { text-align: center; }
.done .big { font-size: 3.5rem; margin: 8px 0; }
</style>
