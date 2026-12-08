<template>
    <div class="fnt-demo fnt-pg" :class="{ 'is-done': advice && advice.kind === 'increaseLoad' }">
        <canvas ref="canvasEl" class="fnt-demo-confetti" aria-hidden="true"></canvas>

        <div class="fnt-demo-top">
            <div>
                <small>Progressão inteligente</small>
                <strong>Rosca martelo · faixa {{ FLOOR }}–{{ TOP }}</strong>
            </div>
            <span class="fnt-demo-pro">PRO</span>
        </div>

        <p class="fnt-demo-label">Última vez, com {{ LOAD }} kg — quantas repetições você fez?</p>

        <div class="fnt-pg-sets">
            <div v-for="(s, i) in reps" :key="i" class="fnt-pg-set">
                <span class="fnt-pg-n">Série {{ i + 1 }}</span>
                <div class="fnt-pg-stepper">
                    <button type="button" :aria-label="`Menos uma repetição na série ${i + 1}`" :disabled="s <= MIN_REPS" @click="change(i, -1)">−</button>
                    <strong aria-live="polite">{{ s }}</strong>
                    <button type="button" :aria-label="`Mais uma repetição na série ${i + 1}`" :disabled="s >= TOP" @click="change(i, 1)">+</button>
                </div>
            </div>
        </div>

        <!-- A mesma linha que aparece no topo do exercício, na tela de treino -->
        <div class="fnt-pg-line" :class="advice && advice.kind === 'increaseLoad' ? 'is-up' : ''">
            <small>Última vez: {{ LOAD }} kg × {{ reps.join(' · ') }}</small>
            <strong v-if="advice && advice.kind === 'increaseLoad'">
                Hoje: {{ fmt(advice.load) }} kg × {{ advice.reps }} — subiu a carga ⬆
            </strong>
            <strong v-else-if="advice">
                Hoje: {{ fmt(advice.load) }} kg, tente {{ advice.reps }} repetições
            </strong>
        </div>

        <p class="fnt-pg-why">
            <template v-if="advice && advice.kind === 'increaseLoad'">
                Você fez o topo da faixa em todas as séries. Agora a carga sobe e as repetições voltam ao piso — um avanço por vez.
            </template>
            <template v-else>
                Ainda não fez {{ TOP }} em todas as séries. Mesma carga, uma repetição a mais na série mais fraca. Leve as três séries a {{ TOP }}.
            </template>
        </p>

        <div class="fnt-pg-plateau">
            <span aria-hidden="true">📉</span>
            <p>Travou? Se um exercício para de evoluir por semanas, o app avisa e propõe <b>uma semana mais leve</b> para destravar.</p>
        </div>

        <transition name="fnt-demo-fade">
            <div v-if="advice && advice.kind === 'increaseLoad'" class="fnt-demo-result">
                <strong>É assim que a carga sobe sem chute.</strong>
                <p>O app faz essa conta em cada exercício, a cada treino.</p>
                <StoreButtons location="demo_progressao" center />
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import { useConfetti } from '@/views/focoNoTreino/composables/useConfetti.js'
import { track } from '@/views/focoNoTreino/composables/useReveal.js'
import { next, RANGE_WIDTH } from '@/views/focoNoTreino/domain/progression.js'

const LOAD = 14
const TOP = 10
const FLOOR = TOP - RANGE_WIDTH
const MIN_REPS = 6

// Começa a uma série do objetivo: dois toques no "+" e a carga sobe.
const reps = ref([10, 9, 8])
const canvasEl = ref(null)
const { burst, stop } = useConfetti()
let started = false

const advice = computed(() => next(reps.value.map((r) => ({ load: LOAD, reps: r })), TOP, 'dumbbell'))
const fmt = (n) => String(n).replace('.', ',')

function change(i, delta) {
    if (!started) {
        started = true
        track('demo_start', { demo: 'progressao', page: 'foco-no-treino' })
    }
    const copy = [...reps.value]
    copy[i] = Math.min(TOP, Math.max(MIN_REPS, copy[i] + delta))
    reps.value = copy
}

watch(() => advice.value && advice.value.kind, (kind, was) => {
    if (kind === 'increaseLoad' && was !== 'increaseLoad') {
        burst(canvasEl.value, 60)
        track('demo_complete', { demo: 'progressao', page: 'foco-no-treino' })
    }
})

onUnmounted(stop)
</script>

<style scoped>
.fnt-pg-sets {
    display: grid;
    gap: 8px;
}
.fnt-pg-set {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px 10px 14px;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
}
.fnt-pg-n {
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .92rem;
    color: var(--fnt-muted);
}
.fnt-pg-stepper {
    display: flex;
    align-items: center;
    gap: 12px;
}
.fnt-pg-stepper strong {
    min-width: 2ch;
    text-align: center;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1.2rem;
    font-variant-numeric: tabular-nums;
}
.fnt-pg-stepper button {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface-high);
    color: var(--fnt-text);
    font-size: 1.3rem;
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
}
.fnt-pg-stepper button:disabled { opacity: .35; cursor: default; }
.fnt-pg-stepper button:not(:disabled):active { transform: scale(.94); }

.fnt-pg-line {
    margin-top: 14px;
    padding: 12px 14px;
    border-radius: var(--fnt-r-md);
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface);
    transition: border-color .25s ease, background .25s ease;
}
.fnt-pg-line.is-up {
    border-color: rgba(0, 230, 118, .45);
    background: rgba(0, 230, 118, .08);
}
.fnt-pg-line small {
    display: block;
    font-size: .8rem;
    color: var(--fnt-muted);
    margin-bottom: 4px;
}
.fnt-pg-line strong {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1rem;
    letter-spacing: -.2px;
}
.fnt-pg-line.is-up strong { color: var(--fnt-accent); }

.fnt-pg-why {
    margin: 10px 0 12px;
    font-size: .88rem;
    line-height: 1.5;
    color: var(--fnt-muted);
}

.fnt-pg-plateau {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: var(--fnt-r-md);
    background: rgba(255, 201, 77, .07);
    border: 1px solid rgba(255, 201, 77, .22);
}
.fnt-pg-plateau p {
    margin: 0;
    font-size: .86rem;
    line-height: 1.5;
    color: var(--fnt-muted);
}
.fnt-pg-plateau b { color: var(--fnt-text); }
</style>
