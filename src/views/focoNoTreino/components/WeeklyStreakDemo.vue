<template>
    <div class="fnt-demo fnt-ws" :class="{ 'is-done': r.met }">
        <canvas ref="canvasEl" class="fnt-demo-confetti" aria-hidden="true"></canvas>

        <div class="fnt-demo-top">
            <div>
                <small>Sequência semanal</small>
                <strong>Meta da semana: {{ r.done }} de {{ r.goal }}</strong>
            </div>
            <span class="fnt-ws-flame" :class="{ 'is-up': r.met }" aria-live="polite">
                🔥 {{ r.current }} sem
            </span>
        </div>

        <p class="fnt-demo-label">Toque nos dias em que você treinou</p>
        <div class="fnt-ws-days" role="group" aria-label="Dias da semana">
            <button
                v-for="(d, i) in DAYS"
                :key="d"
                type="button"
                class="fnt-ws-day"
                :class="{ 'is-on': trained.includes(i + 1) }"
                :aria-pressed="trained.includes(i + 1)"
                :aria-label="`${d}: ${trained.includes(i + 1) ? 'treinou' : 'descanso'}`"
                @click="toggle(i + 1)">
                <span class="fnt-ws-ico" aria-hidden="true">{{ trained.includes(i + 1) ? '💪' : '😴' }}</span>
                <span>{{ d }}</span>
            </button>
        </div>

        <div class="fnt-ws-bar" role="progressbar" :aria-valuenow="r.done" aria-valuemin="0" :aria-valuemax="r.goal">
            <span :style="{ width: Math.min(100, (r.done / r.goal) * 100) + '%' }"></span>
        </div>
        <p class="fnt-ws-status">
            <template v-if="r.met">Meta da semana batida! 🎯</template>
            <template v-else-if="r.done === 0">Descanso não conta contra você. Marque um treino.</template>
            <template v-else>Falta {{ r.remaining }} {{ r.remaining === 1 ? 'treino' : 'treinos' }} — e a semana ainda não acabou.</template>
        </p>

        <!-- O contraste que justifica a sequência semanal: a diária antiga -->
        <div class="fnt-ws-compare">
            <div>
                <small>Em apps de sequência diária</small>
                <strong :class="{ 'is-bad': trained.length > 0 && daily < trained.length }">
                    {{ daily }} {{ daily === 1 ? 'dia' : 'dias' }}
                </strong>
            </div>
            <div>
                <small>No Foco no Treino</small>
                <strong class="fnt-accent-txt">{{ r.current }} semanas</strong>
            </div>
        </div>

        <transition name="fnt-demo-fade">
            <div v-if="r.met" class="fnt-demo-result">
                <strong>Semana cumprida! +1 na sequência</strong>
                <p>Treinou {{ r.done }} vezes e descansou {{ 7 - r.done }} dias — e a sequência subiu. Aqui descansar faz parte do plano.</p>
                <StoreButtons location="demo_sequencia" center />
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import { useConfetti } from '@/views/focoNoTreino/composables/useConfetti.js'
import { track } from '@/views/focoNoTreino/composables/useReveal.js'
import { weekResult, dailyStreak } from '@/views/focoNoTreino/domain/weeklyStreak.js'

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const GOAL = 3
/** Semanas já cumpridas antes desta — a pessoa da demo vem treinando. */
const PRIOR_WEEKS = 4

// Começa com um treino na segunda: a demo já mostra "falta 2" e o visitante
// entende o jogo sem ler instrução.
const trained = ref([1])
const canvasEl = ref(null)
const { burst, stop } = useConfetti()
let started = false

const r = computed(() => weekResult({ trainedWeekdays: trained.value, goal: GOAL, priorWeeks: PRIOR_WEEKS }))
const daily = computed(() => dailyStreak(trained.value))

function toggle(day) {
    if (!started) {
        started = true
        track('demo_start', { demo: 'sequencia', page: 'foco-no-treino' })
    }
    trained.value = trained.value.includes(day)
        ? trained.value.filter((d) => d !== day)
        : [...trained.value, day]
}

watch(() => r.value.met, (met, was) => {
    if (met && !was) {
        burst(canvasEl.value)
        track('demo_complete', { demo: 'sequencia', page: 'foco-no-treino' })
    }
})

onUnmounted(stop)
</script>

<style scoped>
.fnt-ws-flame {
    flex: none;
    padding: 7px 12px;
    border-radius: 999px;
    background: rgba(255, 138, 61, .14);
    color: #FF8A3D;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: .92rem;
    font-variant-numeric: tabular-nums;
    transition: transform .3s cubic-bezier(.34, 1.56, .64, 1);
}
.fnt-ws-flame.is-up { transform: scale(1.12); }

.fnt-ws-days {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
}
.fnt-ws-day {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 12px 0 9px;
    border-radius: 14px;
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface);
    color: var(--fnt-muted);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .74rem;
    cursor: pointer;
    transition: background .2s ease, border-color .2s ease, color .2s ease, transform .12s ease;
}
.fnt-ws-day:active { transform: scale(.95); }
.fnt-ws-day.is-on {
    background: rgba(0, 230, 118, .14);
    border-color: rgba(0, 230, 118, .55);
    color: var(--fnt-accent);
}
.fnt-ws-ico { font-size: 1.25rem; line-height: 1; }

.fnt-ws-bar {
    height: 8px;
    margin-top: 16px;
    border-radius: 999px;
    background: var(--fnt-surface-high);
    overflow: hidden;
}
.fnt-ws-bar span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--fnt-accent);
    transition: width .45s cubic-bezier(.22, 1, .36, 1);
}
.fnt-ws-status {
    min-height: 2.6em;
    margin: 10px 0 14px;
    font-size: .9rem;
    line-height: 1.45;
    color: var(--fnt-muted);
}

.fnt-ws-compare {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}
.fnt-ws-compare > div {
    padding: 12px;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
}
.fnt-ws-compare small {
    display: block;
    font-size: .74rem;
    line-height: 1.3;
    color: var(--fnt-muted);
    margin-bottom: 6px;
}
.fnt-ws-compare strong {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1.2rem;
    font-variant-numeric: tabular-nums;
}
.fnt-ws-compare strong.is-bad { color: #E57373; }
.fnt-accent-txt { color: var(--fnt-accent); }
</style>
