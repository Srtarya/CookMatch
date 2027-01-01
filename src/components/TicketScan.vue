<script setup lang="ts">
import { computed, ref } from 'vue'
import { scanTicket, type TicketLine } from '../services/ticket'
import { addIngredient, hasIngredient } from '../services/store'

const emit = defineEmits<{ (e: 'close', added: string[]): void }>()

type Phase = 'scanning' | 'review'
const phase = ref<Phase>('scanning')
const lines = ref<TicketLine[]>([])
const included = ref<Set<string>>(new Set())

scanTicket().then((result) => {
  lines.value = result
  included.value = new Set(
    result
      .filter((l) => l.ingredient && !hasIngredient(l.ingredient))
      .map((l) => l.ingredient as string),
  )
  phase.value = 'review'
})

const toAdd = computed(() => [...included.value])

function toggle(ingredient: string) {
  if (included.value.has(ingredient)) included.value.delete(ingredient)
  else included.value.add(ingredient)
  included.value = new Set(included.value)
}

function confirm() {
  const added = toAdd.value.filter((i) => addIngredient(i))
  emit('close', added)
}
</script>

<template>
  <div class="overlay" role="dialog" aria-modal="true" aria-label="Escanear ticket">
    <div class="sheet">
      <template v-if="phase === 'scanning'">
        <h2>Escaneando tu ticket…</h2>
        <div class="camera">
          <div class="ticket">
            <p>PECHUGA POLLO 900G</p>
            <p>CEBOLLA MORADA 1KG</p>
            <p>YOGUR GRIEGO NAT</p>
            <p>MIEL MILFLORES</p>
            <p>LIMA UNIDAD</p>
            <p>PAPEL HIGIENICO 12R</p>
          </div>
          <div class="scan-line" />
        </div>
        <p class="subtitle">Leyendo tu ticket… (simulado: aún no lee fotos reales)</p>
      </template>

      <template v-else>
        <h2>Esto he encontrado</h2>
        <p class="subtitle">Revisa qué entra en tu despensa.</p>
        <ul class="lines">
          <li v-for="line in lines" :key="line.raw">
            <div>
              <strong>{{ line.ingredient ?? 'No es comida' }}</strong>
              <small>{{ line.raw }}</small>
            </div>
            <span v-if="!line.ingredient" class="tag">excluido</span>
            <span v-else-if="hasIngredient(line.ingredient)" class="tag">ya lo tienes</span>
            <button
              v-else
              class="switch"
              :class="{ on: included.has(line.ingredient) }"
              :aria-pressed="included.has(line.ingredient)"
              @click="toggle(line.ingredient)"
            >
              {{ included.has(line.ingredient) ? 'Entra' : 'No entra' }}
            </button>
          </li>
        </ul>
        <button class="btn-primary" :disabled="toAdd.length === 0" @click="confirm">
          Añadir {{ toAdd.length }} ingrediente{{ toAdd.length === 1 ? '' : 's' }} a mi despensa
        </button>
        <button class="btn-secondary cancel" @click="emit('close', [])">Cancelar</button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed; inset: 0;
  background: rgba(61, 43, 31, 0.45);
  display: flex; align-items: flex-end; justify-content: center;
  z-index: 20;
}
.sheet {
  background: var(--cream);
  border-radius: 24px 24px 0 0;
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom));
  width: 100%; max-width: 560px;
  max-height: 92vh; overflow: auto;
}
.camera {
  position: relative;
  border: 2px dashed var(--orange-soft);
  border-radius: var(--radius);
  padding: 20px;
  overflow: hidden;
  background: var(--warm-white);
}
.ticket p { margin: 6px 0; font-family: monospace; color: var(--brown-soft); }
.scan-line {
  position: absolute; left: 0; right: 0; height: 3px;
  background: var(--orange);
  animation: scan 1.4s ease-in-out infinite alternate;
}
@keyframes scan { from { top: 8%; } to { top: 92%; } }
.lines { list-style: none; margin: 0 0 20px; padding: 0; }
.lines li {
  display: flex; justify-content: space-between; align-items: center;
  gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line);
  text-transform: capitalize;
}
.lines small { display: block; color: var(--brown-soft); font-family: monospace; text-transform: none; }
.tag { color: var(--brown-soft); font-weight: 700; font-size: 0.9rem; }
.switch {
  border: 1.5px solid var(--orange-soft);
  background: var(--warm-white);
  color: var(--brown-soft);
  border-radius: 999px; padding: 8px 16px; font-weight: 800;
}
.switch.on { background: var(--cream); color: var(--orange-dark); border-color: var(--orange); }
.cancel { width: 100%; margin-top: 10px; }
</style>
