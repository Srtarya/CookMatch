<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { scanTicket, type TicketLine } from '../services/ticket'
import { addIngredient, displayName, hasIngredient } from '../services/store'

const emit = defineEmits<{ (e: 'close', added: string[]): void }>()

type Phase = 'scanning' | 'review'
const phase = ref<Phase>('scanning')
const lines = ref<TicketLine[]>([])
const included = ref<Set<string>>(new Set())

document.body.style.overflow = 'hidden'
onBeforeUnmount(() => (document.body.style.overflow = ''))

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
  <div class="overlay" role="dialog" aria-modal="true" aria-label="Escanear ticket" @click.self="emit('close', [])">
    <div class="sheet">
      <template v-if="phase === 'scanning'">
        <div class="sheet-body">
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
        </div>
        <div class="sheet-footer">
          <button class="btn-secondary cancel" @click="emit('close', [])">Cancelar</button>
        </div>
      </template>

      <template v-else>
        <div class="sheet-body">
          <h2>Esto he encontrado</h2>
          <p class="subtitle">Revisa qué entra en tu despensa. Toca un ingrediente para incluirlo o dejarlo fuera.</p>
          <ul class="lines">
            <li
              v-for="line in lines"
              :key="line.raw"
              :class="{
                selected: line.ingredient && !hasIngredient(line.ingredient) && included.has(line.ingredient),
                muted: !line.ingredient || hasIngredient(line.ingredient),
              }"
            >
              <span class="check" aria-hidden="true">
                {{ !line.ingredient ? '—' : hasIngredient(line.ingredient) ? '✓' : included.has(line.ingredient) ? '✓' : '' }}
              </span>
              <div class="line-text">
                <strong>{{ line.ingredient ? displayName(line.ingredient) : 'No es comida' }}</strong>
                <small>{{ line.raw }}</small>
              </div>
              <span v-if="!line.ingredient" class="tag">No es comida · excluido</span>
              <span v-else-if="hasIngredient(line.ingredient)" class="tag have">Ya lo tienes</span>
              <button
                v-else
                class="switch"
                :class="{ on: included.has(line.ingredient) }"
                role="switch"
                :aria-checked="included.has(line.ingredient)"
                :aria-label="`Incluir ${displayName(line.ingredient)} en mi despensa`"
                @click="toggle(line.ingredient)"
              >
                <span class="knob" />
              </button>
            </li>
          </ul>
        </div>
        <div class="sheet-footer">
          <button class="btn-primary" :disabled="toAdd.length === 0" @click="confirm">
            Añadir {{ toAdd.length }} ingrediente{{ toAdd.length === 1 ? '' : 's' }} a mi despensa
          </button>
          <button class="btn-secondary cancel" @click="emit('close', [])">Cancelar</button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed; inset: 0;
  background: rgba(61, 43, 31, 0.45);
  display: flex; align-items: center; justify-content: center;
  padding: 16px;
  z-index: 50;
}
.sheet {
  background: var(--cream);
  border-radius: 24px;
  width: 100%; max-width: 560px;
  max-height: calc(100dvh - 32px);
  display: flex; flex-direction: column;
  overflow: hidden;
  box-shadow: 0 18px 50px rgba(61, 43, 31, 0.28);
}
.sheet-body { overflow-y: auto; padding: 24px 20px 8px; }
.sheet-footer {
  flex: none;
  padding: 14px 20px calc(18px + env(safe-area-inset-bottom));
  background: var(--cream);
  border-top: 1px solid var(--line);
}
.camera {
  position: relative;
  border: 2px dashed var(--orange-soft);
  border-radius: var(--radius);
  padding: 20px;
  overflow: hidden;
  background: var(--warm-white);
  margin-bottom: 16px;
}
.ticket p { margin: 6px 0; font-family: monospace; color: var(--brown-soft); }
.scan-line {
  position: absolute; left: 0; right: 0; height: 3px;
  background: var(--orange);
  animation: scan 1.4s ease-in-out infinite alternate;
}
@keyframes scan { from { top: 8%; } to { top: 92%; } }
.lines { list-style: none; margin: 0 0 16px; padding: 0; display: grid; gap: 10px; }
.lines li {
  display: flex; align-items: center;
  gap: 12px; padding: 14px 16px;
  background: var(--warm-white);
  border: 1.5px solid var(--line);
  border-radius: 16px;
}
.lines li.selected { border-color: var(--orange); background: #fff7ea; }
.lines li.muted { opacity: 0.72; }
.check {
  width: 30px; height: 30px; flex: none;
  border-radius: 50%;
  border: 1.5px solid var(--orange-soft);
  background: var(--cream);
  color: var(--orange-dark);
  display: grid; place-items: center;
  font-weight: 900;
}
.lines li.selected .check { background: var(--orange); border-color: var(--orange); color: #fff; }
.line-text { flex: 1; min-width: 0; }
.lines small { display: block; color: var(--brown-soft); font-family: monospace; margin-top: 2px; }
.tag {
  flex: none;
  background: var(--cream);
  border: 1px solid var(--line);
  color: var(--brown-soft);
  border-radius: 999px;
  padding: 7px 12px;
  font-weight: 800; font-size: 0.85rem;
  text-align: center;
}
.tag.have { color: var(--orange-dark); border-color: var(--orange-soft); }
.switch {
  flex: none;
  width: 58px; height: 34px;
  border-radius: 999px;
  border: 1.5px solid var(--orange-soft);
  background: var(--cream);
  padding: 3px;
  display: flex; align-items: center;
}
.switch .knob {
  width: 24px; height: 24px;
  border-radius: 50%;
  background: var(--warm-white);
  border: 1.5px solid var(--orange-soft);
  transition: transform 0.18s ease;
}
.switch.on { background: var(--orange); border-color: var(--orange); }
.switch.on .knob { transform: translateX(24px); background: #fff; border-color: #fff; }
.cancel { width: 100%; margin-top: 10px; }
@media (max-width: 420px) {
  .tag { font-size: 0.78rem; padding: 6px 9px; }
  .lines li { padding: 12px; gap: 9px; }
}
</style>
