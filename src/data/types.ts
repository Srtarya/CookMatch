export interface RecipeStep {
  title: string
  detail: string
  /** Ingredientes que entran en este paso, con cantidad y corte. */
  ingredients?: string[]
  /** Temporizador en minutos, si el paso lo tiene. */
  timerMinutes?: number
}

export interface Recipe {
  id: string
  title: string
  summary: string
  /** Foto del plato (URL externa estable). */
  image: string
  imageAlt: string
  servings: number
  /** Ingredientes principales: son los que cuentan para el match con la despensa. */
  mainIngredients: string[]
  ingredients: string[]
  steps: RecipeStep[]
  notes?: string[]
  /** La receta más cocinada por la comunidad (en v2 saldrá de datos reales). */
  mostCooked?: boolean
}
