<template>
    <div class="fnt-sim" :class="{ 'is-done': done }">
        <canvas ref="canvasEl" class="fnt-sim-confetti" aria-hidden="true"></canvas>

        <!-- Cabeçalho: espelha a barra superior da tela de execução do app -->
        <div class="fnt-sim-top">
            <div class="fnt-sim-top-txt">
                <small>Exercício 5/5</small>
                <strong>{{ completed + 17 }}/20 séries</strong>
            </div>
            <div class="fnt-sim-clock" :class="{ 'is-live': started }">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>
                </svg>
                <span>{{ clock }}</span>
            </div>
        </div>

        <div class="fnt-sim-bar" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
            <span :style="{ width: pct + '%' }"></span>
        </div>

        <img
            class="fnt-sim-media"
            :src="exerciseImg"
            alt="Demonstração do exercício rosca martelo"
            loading="lazy"
            decoding="async" />

        <div class="fnt-sim-name">
            <div>
                <strong>Rosca martelo</strong>
                <small>Bíceps</small>
            </div>
            <span class="fnt-sim-xp-total">{{ xp }} XP</span>
        </div>

        <!-- Séries -->
        <div class="fnt-sim-head" aria-hidden="true">
            <span>#</span><span>REPS</span><span>CARGA</span><span></span>
        </div>

        <button
            v-for="set in sets"
            :key="set.n"
            type="button"
            class="fnt-sim-row"
            :class="{ 'is-done': set.n <= completed, 'is-current': set.n === completed + 1 && !done }"
            :disabled="set.n !== completed + 1"
            :aria-label="`Marcar série ${set.n} como feita`"
            @click="completeSet">
            <span class="fnt-sim-n">{{ set.n }}</span>
            <span class="fnt-sim-v">{{ set.reps }}</span>
            <span class="fnt-sim-v">{{ set.load }} kg</span>
            <span class="fnt-sim-check">
                <svg v-if="set.n <= completed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 12.5l5 5L20 6.5"/>
                </svg>
            </span>
        </button>

        <!-- Descanso -->
        <transition name="fnt-fade">
            <div v-if="resting" class="fnt-sim-rest">
                <svg class="fnt-sim-rest-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>
                </svg>
                <strong>Descanso</strong>
                <span class="fnt-sim-rest-time">{{ restLabel }}</span>
                <button type="button" class="fnt-sim-ghost" @click.stop="restLeft += 15">+15s</button>
                <button type="button" class="fnt-sim-ghost" @click.stop="skipRest">Pular</button>
            </div>
        </transition>

        <!-- Resultado -->
        <transition name="fnt-fade">
            <div v-if="done" class="fnt-sim-result">
                <div class="fnt-sim-result-head">
                    <span class="fnt-sim-result-ico">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 12.5l5 5L20 6.5"/>
                        </svg>
                    </span>
                    <div>
                        <strong>Treino concluído!</strong>
                        <small>Mais um passo na sua evolução 💪</small>
                    </div>
                </div>
                <p class="fnt-sim-result-copy">
                    Isso foi só uma série. No app são treinos inteiros, cárdio, recordes e a sua evolução mês a mês.
                </p>
                <StoreButtons location="simulador" center />
                <button type="button" class="fnt-sim-reset" @click="reset">Refazer</button>
            </div>
        </transition>

        <!-- Ação principal -->
        <button
            v-if="!done"
            type="button"
            class="fnt-sim-cta"
            @click="completeSet">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 12.5l5 5L20 6.5"/>
            </svg>
            Marcar série {{ completed + 1 }} como feita
        </button>

        <p v-if="!started" class="fnt-sim-hint">{{ hint }}</p>

        <!-- XP flutuante -->
        <transition-group name="fnt-xp" tag="div" class="fnt-sim-floats" aria-hidden="true">
            <span v-for="f in floats" :key="f.id" class="fnt-sim-float">+{{ f.amount }} XP</span>
        </transition-group>
    </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import { useConfetti } from '@/views/focoNoTreino/composables/useConfetti.js'
import { track } from '@/views/focoNoTreino/composables/useReveal.js'

defineProps({
    hint: { type: String, default: 'Toque em “Marcar série 1 como feita”' }
})

const exerciseImg = require('@/assets/foco-no-treino/exercicio-rosca-martelo.webp')

const REST_SECONDS = 90
const XP_PER_SET = 40

const sets = [
    { n: 1, reps: 10, load: 14 },
    { n: 2, reps: 10, load: 14 },
    { n: 3, reps: 10, load: 14 }
]

const canvasEl = ref(null)
const { burst, stop } = useConfetti()

const completed = ref(0)
const started = ref(false)
const resting = ref(false)
const restLeft = ref(REST_SECONDS)
const elapsed = ref(0)
const xp = ref(0)
const floats = ref([])

let restTimer = null
let clockTimer = null
let floatId = 0

const done = computed(() => completed.value === sets.length)
const pct = computed(() => Math.round(((completed.value + 17) / 20) * 100))

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
const clock = computed(() => fmt(elapsed.value))
const restLabel = computed(() => `${Math.floor(restLeft.value / 60)}:${String(restLeft.value % 60).padStart(2, '0')}`)

function pushFloat(amount) {
    const id = ++floatId
    floats.value.push({ id, amount })
    setTimeout(() => {
        floats.value = floats.value.filter((f) => f.id !== id)
    }, 1300)
}

function startClock() {
    if (clockTimer) return
    clockTimer = setInterval(() => { elapsed.value += 1 }, 1000)
}

function startRest() {
    resting.value = true
    restLeft.value = REST_SECONDS
    restTimer = setInterval(() => {
        restLeft.value -= 1
        if (restLeft.value <= 0) skipRest()
    }, 1000)
}

function skipRest() {
    clearInterval(restTimer)
    restTimer = null
    resting.value = false
}

function completeSet() {
    if (done.value) return
    // O descanso aqui é demonstração, não regra: quem quiser seguir direto segue.
    // Travar o botão nesta página só faria o visitante desistir do simulador.
    if (resting.value) skipRest()

    if (!started.value) {
        started.value = true
        startClock()
        track('simulator_start', { page: 'foco-no-treino' })
    }

    completed.value += 1
    xp.value += XP_PER_SET
    pushFloat(XP_PER_SET)

    if (done.value) {
        clearInterval(clockTimer)
        clockTimer = null
        burst(canvasEl.value)
        track('simulator_complete', { page: 'foco-no-treino', seconds: elapsed.value })
    } else {
        startRest()
    }
}

function reset() {
    skipRest()
    clearInterval(clockTimer)
    clockTimer = null
    stop()
    completed.value = 0
    started.value = false
    elapsed.value = 0
    xp.value = 0
    floats.value = []
}

onUnmounted(() => {
    clearInterval(restTimer)
    clearInterval(clockTimer)
    stop()
})
</script>

<style scoped>
.fnt-sim {
    position: relative;
    width: 100%;
    max-width: 420px;
    margin-inline: auto;
    padding: 18px;
    border-radius: var(--fnt-r-lg);
    border: 1px solid var(--fnt-border);
    background: var(--fnt-surface-low);
    text-align: left;
    overflow: hidden;
}
.fnt-sim.is-done {
    border-color: rgba(0, 230, 118, .35);
    box-shadow: var(--fnt-glow);
}

.fnt-sim-confetti {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 5;
}

/* Cabeçalho */
.fnt-sim-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
}
.fnt-sim-top-txt small {
    display: block;
    font-size: .78rem;
    color: var(--fnt-muted);
}
.fnt-sim-top-txt strong {
    font-family: 'Alexandria', sans-serif;
    font-size: 1.02rem;
    letter-spacing: -.3px;
}
.fnt-sim-clock {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 14px;
    border-radius: 999px;
    background: var(--fnt-surface-high);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .95rem;
    font-variant-numeric: tabular-nums;
    color: var(--fnt-muted);
    transition: color .25s ease;
}
.fnt-sim-clock.is-live { color: var(--fnt-text); }
.fnt-sim-clock svg { width: 17px; height: 17px; }

/* Barra de progresso */
.fnt-sim-bar {
    height: 7px;
    border-radius: 999px;
    background: var(--fnt-surface-high);
    overflow: hidden;
    margin-bottom: 16px;
}
.fnt-sim-bar span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--fnt-accent);
    transition: width .45s cubic-bezier(.22, 1, .36, 1);
}

.fnt-sim-media {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 20 / 9;
    object-fit: cover;
    border-radius: var(--fnt-r-md);
    margin-bottom: 14px;
    background: var(--fnt-surface-high);
}

.fnt-sim-name {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
}
.fnt-sim-name strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-size: 1.22rem;
    font-weight: 800;
    letter-spacing: -.5px;
}
.fnt-sim-name small {
    font-size: .86rem;
    color: var(--fnt-muted);
}
.fnt-sim-xp-total {
    flex: none;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(0, 230, 118, .12);
    color: var(--fnt-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .82rem;
    font-variant-numeric: tabular-nums;
}

/* Tabela de séries */
.fnt-sim-head,
.fnt-sim-row {
    display: grid;
    grid-template-columns: 34px 1fr 1fr 54px;
    align-items: center;
    gap: 8px;
}
.fnt-sim-head {
    padding: 0 14px 8px;
    font-size: .7rem;
    font-weight: 700;
    letter-spacing: .8px;
    color: var(--fnt-muted);
}
.fnt-sim-head span:nth-child(2),
.fnt-sim-head span:nth-child(3),
.fnt-sim-row .fnt-sim-v { text-align: center; }

.fnt-sim-row {
    width: 100%;
    margin-bottom: 8px;
    padding: 13px 14px;
    border-radius: var(--fnt-r-md);
    border: 1px solid transparent;
    background: var(--fnt-surface);
    color: var(--fnt-text);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: 1.06rem;
    cursor: pointer;
    transition: background .2s ease, border-color .2s ease, transform .12s ease;
}
.fnt-sim-row:disabled { cursor: default; }
.fnt-sim-row.is-current:not(:disabled):hover { background: var(--fnt-surface-high); }
.fnt-sim-row.is-current:not(:disabled):active { transform: scale(.985); }
.fnt-sim-row.is-done {
    background: rgba(0, 230, 118, .08);
    border-color: rgba(0, 230, 118, .38);
}
.fnt-sim-n { color: var(--fnt-muted); font-size: .95rem; }
.fnt-sim-row.is-done .fnt-sim-n { color: var(--fnt-accent); }

.fnt-sim-check {
    justify-self: end;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 13px;
    border: 2px solid var(--fnt-border-strong);
    color: var(--fnt-on-accent);
    transition: background .2s ease, border-color .2s ease;
}
.fnt-sim-row.is-done .fnt-sim-check {
    background: var(--fnt-accent);
    border-color: var(--fnt-accent);
}
.fnt-sim-check svg { width: 20px; height: 20px; }

/* Descanso */
.fnt-sim-rest {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 4px 0 12px;
    padding: 13px 14px;
    border-radius: var(--fnt-r-md);
    border: 1px solid rgba(0, 230, 118, .3);
    background: rgba(0, 230, 118, .07);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
}
.fnt-sim-rest-ico { width: 22px; height: 22px; flex: none; color: var(--fnt-accent); }
.fnt-sim-rest-time {
    margin-right: auto;
    font-variant-numeric: tabular-nums;
}
.fnt-sim-ghost {
    padding: 4px 8px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--fnt-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .88rem;
    cursor: pointer;
}
.fnt-sim-ghost:hover { background: rgba(0, 230, 118, .12); }

/* Resultado */
.fnt-sim-result {
    margin-top: 6px;
    padding: 18px;
    border-radius: var(--fnt-r-md);
    border: 1px solid rgba(0, 230, 118, .3);
    background: rgba(0, 230, 118, .07);
    position: relative;
    z-index: 6;
}
.fnt-sim-result-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
}
.fnt-sim-result-ico {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    flex: none;
    border-radius: 999px;
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
}
.fnt-sim-result-ico svg { width: 22px; height: 22px; }
.fnt-sim-result-head strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-size: 1.15rem;
    font-weight: 800;
    letter-spacing: -.4px;
}
.fnt-sim-result-head small { color: var(--fnt-muted); font-size: .86rem; }
.fnt-sim-result-copy {
    margin: 0 0 14px;
    font-size: .93rem;
    line-height: 1.55;
    color: var(--fnt-muted);
}
.fnt-sim-reset {
    display: block;
    margin: 12px auto 0;
    padding: 4px 10px;
    border: 0;
    background: transparent;
    color: var(--fnt-muted);
    font-size: .84rem;
    text-decoration: underline;
    cursor: pointer;
}
.fnt-sim-reset:hover { color: var(--fnt-text); }

/* Ação principal */
.fnt-sim-cta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    margin-top: 6px;
    padding: 16px;
    border: 0;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: 1.06rem;
    cursor: pointer;
    box-shadow: var(--fnt-glow);
    transition: filter .2s ease, transform .12s ease, box-shadow .2s ease;
}
.fnt-sim-cta svg { width: 20px; height: 20px; }
.fnt-sim-cta:hover { filter: brightness(1.08); }
.fnt-sim-cta:active { transform: scale(.985); }
.fnt-sim-hint {
    margin: 10px 0 0;
    text-align: center;
    font-size: .82rem;
    color: var(--fnt-muted);
}

/* XP flutuante */
.fnt-sim-floats {
    position: absolute;
    top: 34%;
    right: 22px;
    z-index: 4;
    pointer-events: none;
}
.fnt-sim-float {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1.2rem;
    color: var(--fnt-accent);
    text-shadow: 0 2px 12px rgba(0, 230, 118, .5);
}
.fnt-xp-enter-active { transition: all .25s ease-out; }
.fnt-xp-leave-active { transition: all 1s ease-out; }
.fnt-xp-enter-from { opacity: 0; transform: translateY(10px) scale(.8); }
.fnt-xp-leave-to { opacity: 0; transform: translateY(-58px); }

.fnt-fade-enter-active,
.fnt-fade-leave-active { transition: opacity .25s ease, transform .25s ease; }
.fnt-fade-enter-from,
.fnt-fade-leave-to { opacity: 0; transform: translateY(-6px); }

@media (prefers-reduced-motion: reduce) {
    .fnt-sim *,
    .fnt-sim-bar span { transition: none !important; }
}
</style>
