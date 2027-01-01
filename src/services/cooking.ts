import { reactive } from 'vue'
import { cancelTimer } from './timer'

/**
 * Sesión de cocina en curso: receta y paso actual.
 * Vive fuera de la vista para que navegar a Despensa/Recetas por la
 * barra inferior y volver a Cocina te deje en el mismo paso.
 * Solo se reinicia al terminar de cocinar o al pulsar Salir arriba.
 */
export const cookingSession = reactive<{
  recipeId: string | null
  stepIndex: number
  finished: boolean
}>({
  recipeId: null,
  stepIndex: 0,
  finished: false,
})

/** Empieza una receta nueva; si ya estabas en esa, retoma donde ibas. */
export function startCookingSession(recipeId: string) {
  if (cookingSession.recipeId === recipeId) return
  cookingSession.recipeId = recipeId
  cookingSession.stepIndex = 0
  cookingSession.finished = false
}

/** Terminar o Salir: se cierra la sesión y su temporizador. */
export function endCookingSession() {
  cookingSession.recipeId = null
  cookingSession.stepIndex = 0
  cookingSession.finished = false
  cancelTimer()
}
