import { computed, reactive, watch } from 'vue'
import { recipes } from '../data/recipes'
import type { Recipe } from '../data/types'

/**
 * Estado de la app: despensa, favoritas e historial de cocinadas.
 * Se guarda en localStorage; en v2 vivirá en el backend Django por usuaria.
 */
interface State {
  pantry: string[]
  favorites: string[]
  cooked: { recipeId: string; date: string }[]
}

const KEY = 'cookmatch:state'

const initial: State = {
  pantry: ['pollo', 'cebolla', 'ajo', 'curry', 'yogur griego'],
  favorites: ['pollo-curry-yogur-miel'],
  cooked: [{ recipeId: 'bolonesa-ligera', date: '2026-12-28' }],
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...(JSON.parse(raw) as State) } : structuredClone(initial)
  } catch {
    return structuredClone(initial)
  }
}

export const state = reactive<State>(load())

watch(state, () => localStorage.setItem(KEY, JSON.stringify(state)), { deep: true })

export const displayName = (name: string) => {
  const clean = normalize(name).replace(/\s+/g, ' ')
  return clean ? clean[0].toUpperCase() + clean.slice(1) : clean
}

export const normalize = (name: string) =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

export function hasIngredient(name: string): boolean {
  return state.pantry.some((p) => normalize(p) === normalize(name))
}

export function addIngredient(name: string): boolean {
  const clean = normalize(name).replace(/\s+/g, ' ')
  if (!clean || hasIngredient(clean)) return false
  state.pantry.unshift(clean)
  return true
}

export function removeIngredient(name: string): void {
  state.pantry = state.pantry.filter((p) => normalize(p) !== normalize(name))
}

export function toggleFavorite(recipeId: string): void {
  const i = state.favorites.indexOf(recipeId)
  if (i >= 0) state.favorites.splice(i, 1)
  else state.favorites.push(recipeId)
}

export function markCooked(recipeId: string): void {
  state.cooked.unshift({ recipeId, date: new Date().toISOString().slice(0, 10) })
}

export interface RecipeMatch {
  recipe: Recipe
  have: string[]
  missing: string[]
  percent: number
}

export function matchOf(recipe: Recipe): RecipeMatch {
  const have = recipe.mainIngredients.filter(hasIngredient)
  const missing = recipe.mainIngredients.filter((i) => !hasIngredient(i))
  return {
    recipe,
    have,
    missing,
    percent: Math.round((have.length / recipe.mainIngredients.length) * 100),
  }
}

export const suggestedRecipes = computed(() =>
  recipes.map(matchOf).sort((a, b) => b.percent - a.percent),
)

export interface Suggestion {
  ingredient: string
  reason: string
}

/**
 * «Toca para añadir»: primero ingredientes de tus favoritas, después de
 * recetas que ya cocinaste, y solo como respaldo, para completar recetas.
 */
export function pantrySuggestions(): { fromFavorites: Suggestion[]; fromCooked: Suggestion[]; toComplete: Suggestion[] } {
  const seen = new Set<string>()
  const collect = (list: Recipe[], reason: (r: Recipe) => string): Suggestion[] => {
    const out: Suggestion[] = []
    for (const recipe of list) {
      for (const ingredient of recipe.mainIngredients) {
        const key = normalize(ingredient)
        if (hasIngredient(ingredient) || seen.has(key)) continue
        seen.add(key)
        out.push({ ingredient, reason: reason(recipe) })
      }
    }
    return out
  }

  const favoriteRecipes = recipes.filter((r) => state.favorites.includes(r.id))
  const cookedRecipes = [...new Set(state.cooked.map((c) => c.recipeId))]
    .map((id) => recipes.find((r) => r.id === id))
    .filter((r): r is Recipe => Boolean(r))

  const fromFavorites = collect(favoriteRecipes, (r) => `para tu ${shortTitle(r)}`)
  const fromCooked = collect(cookedRecipes, (r) => `de tu ${shortTitle(r)}`)
  const toComplete =
    fromFavorites.length + fromCooked.length === 0
      ? collect(recipes, (r) => `para ${shortTitle(r)}`).slice(0, 8)
      : []

  return { fromFavorites, fromCooked, toComplete }
}

function shortTitle(recipe: Recipe): string {
  return recipe.title.split(' con ')[0].toLowerCase()
}
