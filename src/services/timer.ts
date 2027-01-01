import { computed, reactive, ref } from 'vue'

/**
 * Temporizador de cocina persistente, como en el prototipo aprobado:
 * vive fuera de la tarjeta del paso, así sigue corriendo aunque cambies
 * de paso (o salgas del modo cocina) y al volver muestra el tiempo
 * restante real, nunca reseteado.
 *
 * Se guarda la hora de fin (endAt) y el restante se calcula contra el
 * reloj, de modo que no se pierde tiempo aunque la pestaña se duerma.
 */
interface TimerState {
  recipeId: string | null
  stepIndex: number | null
  /** Instante (ms) en el que termina, si está corriendo. */
  endAt: number | null
  /** Segundos restantes cuando está en pausa. */
  pausedLeft: number | null
  running: boolean
  finished: boolean
}

export const timer = reactive<TimerState>({
  recipeId: null,
  stepIndex: null,
  endAt: null,
  pausedLeft: null,
  running: false,
  finished: false,
})

const now = ref(Date.now())
let interval: ReturnType<typeof setInterval> | undefined

export const timerActive = computed(() => timer.recipeId !== null)

export const secondsLeft = computed<number | null>(() => {
  if (!timerActive.value) return null
  if (timer.finished) return 0
  if (timer.running && timer.endAt !== null) {
    return Math.max(0, Math.ceil((timer.endAt - now.value) / 1000))
  }
  return timer.pausedLeft
})

export const timerLabel = computed(() => {
  const left = secondsLeft.value
  if (left === null) return ''
  const m = Math.floor(left / 60)
  const s = String(left % 60).padStart(2, '0')
  return `${m}:${s}`
})

function tick() {
  now.value = Date.now()
  if (timer.running && timer.endAt !== null && now.value >= timer.endAt) {
    timer.running = false
    timer.finished = true
    timer.pausedLeft = 0
    stopInterval()
    beep()
  }
}

function startInterval() {
  stopInterval()
  now.value = Date.now()
  interval = setInterval(tick, 250)
}

function stopInterval() {
  if (interval) clearInterval(interval)
  interval = undefined
}

export function startTimer(recipeId: string, stepIndex: number, minutes: number) {
  timer.recipeId = recipeId
  timer.stepIndex = stepIndex
  timer.finished = false
  timer.pausedLeft = null
  timer.endAt = Date.now() + minutes * 60 * 1000
  timer.running = true
  startInterval()
}

export function pauseTimer() {
  if (!timer.running) return
  timer.pausedLeft = secondsLeft.value
  timer.running = false
  timer.endAt = null
  stopInterval()
}

export function resumeTimer() {
  if (timer.running || timer.finished || timer.pausedLeft === null) return
  timer.endAt = Date.now() + timer.pausedLeft * 1000
  timer.pausedLeft = null
  timer.running = true
  startInterval()
}

export function cancelTimer() {
  timer.recipeId = null
  timer.stepIndex = null
  timer.endAt = null
  timer.pausedLeft = null
  timer.running = false
  timer.finished = false
  stopInterval()
}

function beep() {
  try {
    const ctx = new AudioContext()
    ;[0, 0.35, 0.7].forEach((delay) => {
      const osc = ctx.createOscillator()
      osc.frequency.value = 880
      osc.connect(ctx.destination)
      osc.start(ctx.currentTime + delay)
      osc.stop(ctx.currentTime + delay + 0.25)
    })
  } catch {
    /* sin sonido si el navegador no deja */
  }
}
