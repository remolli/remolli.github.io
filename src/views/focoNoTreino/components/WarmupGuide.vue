<template>
    <div class="fnt-demo fnt-wu" :class="{ 'is-done': done }">
        <canvas ref="canvasEl" class="fnt-demo-confetti" aria-hidden="true"></canvas>

        <div class="fnt-demo-top">
            <div>
                <small>Aquecimento · {{ Math.min(index + 1, MOVES.length) }} de {{ MOVES.length }}</small>
                <strong>{{ done ? 'Corpo aquecido!' : move.name }}</strong>
            </div>
            <span class="fnt-wu-min">Grátis</span>
        </div>

        <div class="fnt-wu-bar" aria-hidden="true">
            <span v-for="(m, i) in MOVES" :key="m.name" :class="{ 'is-done': i < index || done, 'is-now': i === index && !done }"></span>
        </div>

        <template v-if="!done">
            <div class="fnt-wu-media">
                <img
                    v-for="(src, f) in move.images"
                    :key="src"
                    :src="src"
                    :alt="f === 0 ? `Demonstração: ${move.name}` : ''"
                    :class="{ 'is-on': frame === f }"
                    loading="lazy"
                    decoding="async" />
                <span v-if="move.perSide && running && left <= SECONDS / 2 && left > SECONDS / 2 - 2" class="fnt-wu-switch">Troque de lado</span>
            </div>

            <div class="fnt-wu-row">
                <svg class="fnt-wu-ring" viewBox="0 0 64 64" role="timer" :aria-label="`${left} segundos`">
                    <circle cx="32" cy="32" r="27" class="fnt-wu-ring-bg" />
                    <circle cx="32" cy="32" r="27" class="fnt-wu-ring-fg" :stroke-dasharray="C" :stroke-dashoffset="C * (1 - left / SECONDS)" />
                    <text x="32" y="38" text-anchor="middle">{{ left }}</text>
                </svg>
                <ol class="fnt-wu-steps">
                    <li v-for="s in move.steps" :key="s">{{ s }}</li>
                </ol>
            </div>

            <button v-if="!started" type="button" class="fnt-demo-btn" @click="start">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                Começar aquecimento
            </button>
            <div v-else class="fnt-wu-controls">
                <button type="button" class="fnt-demo-ghost" :disabled="index === 0" @click="go(index - 1)">Anterior</button>
                <button type="button" class="fnt-wu-pause" @click="running ? pause() : resume()">
                    {{ running ? 'Pausar' : 'Continuar' }}
                </button>
                <button type="button" class="fnt-demo-ghost" @click="go(index + 1)">Pular</button>
            </div>
            <p class="fnt-demo-hint">Na demonstração cada movimento dura {{ SECONDS }} s. No app, 40 s — com troca de lado na metade.</p>
        </template>

        <transition name="fnt-demo-fade">
            <div v-if="done" class="fnt-demo-result">
                <strong>Agora é com o treino.</strong>
                <p>Comece as primeiras séries com carga mais leve. No app o aquecimento é montado para os músculos do treino do dia — e tem alongamento no fim e mobilidade nos dias de descanso.</p>
                <StoreButtons location="demo_aquecimento" center />
                <button type="button" class="fnt-demo-link" @click="reset">Refazer</button>
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import { useConfetti } from '@/views/focoNoTreino/composables/useConfetti.js'
import { track } from '@/views/focoNoTreino/composables/useReveal.js'

/**
 * Quatro movimentos reais do aquecimento geral do app —
 * `workout-app/lib/features/mobility/data/mobility_catalog.dart`, com nome e
 * instruções de `exercises/data/i18n/mobility_content_pt.dart`. As fotos são
 * as mesmas do app (free-exercise-db, domínio público); o app alterna as
 * duas posições para sugerir o movimento, e aqui também.
 */
const MOVES = [
    {
        name: 'Gato e vaca',
        perSide: false,
        images: [require('@/assets/foco-no-treino/mobilidade/gato-e-vaca-0.webp'), require('@/assets/foco-no-treino/mobilidade/gato-e-vaca-1.webp')],
        steps: ['Fique de quatro apoios, mãos abaixo dos ombros.', 'Arredonde as costas olhando para o umbigo.', 'Depois afunde a coluna olhando para a frente, devagar.']
    },
    {
        name: 'Círculos com os braços',
        perSide: false,
        images: [require('@/assets/foco-no-treino/mobilidade/circulos-bracos-0.webp'), require('@/assets/foco-no-treino/mobilidade/circulos-bracos-1.webp')],
        steps: ['Em pé, abra os braços na altura dos ombros.', 'Faça círculos pequenos para a frente.', 'Na metade do tempo, inverta o sentido.']
    },
    {
        name: 'Círculos com o quadril',
        perSide: true,
        images: [require('@/assets/foco-no-treino/mobilidade/circulos-quadril-0.webp'), require('@/assets/foco-no-treino/mobilidade/circulos-quadril-1.webp')],
        steps: ['Apoie uma mão na parede e suba um joelho até a altura do quadril.', 'Abra o joelho para o lado desenhando um círculo grande.', 'Movimento lento. Troque de perna na metade.']
    },
    {
        name: 'Avanço com rotação',
        perSide: true,
        images: [require('@/assets/foco-no-treino/mobilidade/avanco-com-rotacao-0.webp'), require('@/assets/foco-no-treino/mobilidade/avanco-com-rotacao-1.webp')],
        steps: ['Dê um passo à frente e desça o joelho de trás perto do chão.', 'Apoie a mão do mesmo lado da perna da frente no chão.', 'Gire o tronco abrindo o outro braço para o alto.']
    }
]

/** Acelerado de propósito: 4 × 40 s seria longo demais para uma landing. */
const SECONDS = 10
const C = 2 * Math.PI * 27

const index = ref(0)
const left = ref(SECONDS)
const frame = ref(0)
const started = ref(false)
const running = ref(false)
const done = ref(false)
const canvasEl = ref(null)
const { burst, stop } = useConfetti()
let timer = null

const move = computed(() => MOVES[Math.min(index.value, MOVES.length - 1)])

function tick() {
    frame.value = frame.value === 0 ? 1 : 0
    left.value -= 1
    if (left.value <= 0) go(index.value + 1)
}

function startTimer() {
    clearInterval(timer)
    timer = setInterval(tick, 1000)
    running.value = true
}

function pause() {
    clearInterval(timer)
    timer = null
    running.value = false
}

function resume() { startTimer() }

function start() {
    started.value = true
    track('demo_start', { demo: 'aquecimento', page: 'foco-no-treino' })
    startTimer()
}

function go(i) {
    if (i < 0) return
    if (i >= MOVES.length) {
        pause()
        done.value = true
        burst(canvasEl.value, 70)
        track('demo_complete', { demo: 'aquecimento', page: 'foco-no-treino' })
        return
    }
    index.value = i
    left.value = SECONDS
    frame.value = 0
    if (started.value && !running.value) startTimer()
}

function reset() {
    pause()
    stop()
    index.value = 0
    left.value = SECONDS
    frame.value = 0
    started.value = false
    done.value = false
}

onUnmounted(() => {
    clearInterval(timer)
    stop()
})
</script>

<style scoped>
.fnt-wu-min {
    flex: none;
    padding: 6px 12px;
    border-radius: 999px;
    background: var(--fnt-surface-high);
    color: var(--fnt-muted);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .78rem;
}

.fnt-wu-bar {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
    margin-bottom: 14px;
}
.fnt-wu-bar span {
    height: 6px;
    border-radius: 999px;
    background: var(--fnt-surface-high);
    transition: background .3s ease;
}
.fnt-wu-bar span.is-now { background: rgba(0, 230, 118, .45); }
.fnt-wu-bar span.is-done { background: var(--fnt-accent); }

.fnt-wu-media {
    position: relative;
    aspect-ratio: 850 / 567;
    border-radius: var(--fnt-r-md);
    overflow: hidden;
    background: #fff;
    margin-bottom: 14px;
}
.fnt-wu-media img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity .35s ease;
}
.fnt-wu-media img.is-on { opacity: 1; }
.fnt-wu-switch {
    position: absolute;
    left: 50%;
    bottom: 12px;
    transform: translateX(-50%);
    padding: 7px 14px;
    border-radius: 999px;
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: .85rem;
}

.fnt-wu-row {
    display: flex;
    gap: 14px;
    align-items: flex-start;
}
.fnt-wu-ring { flex: none; width: 64px; height: 64px; }
.fnt-wu-ring-bg { fill: none; stroke: var(--fnt-surface-high); stroke-width: 6; }
.fnt-wu-ring-fg {
    fill: none;
    stroke: var(--fnt-accent);
    stroke-width: 6;
    stroke-linecap: round;
    transform: rotate(-90deg);
    transform-origin: 50% 50%;
    transition: stroke-dashoffset 1s linear;
}
.fnt-wu-ring text {
    fill: var(--fnt-text);
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 18px;
}
.fnt-wu-steps {
    margin: 0;
    padding-left: 18px;
    font-size: .86rem;
    line-height: 1.5;
    color: var(--fnt-muted);
}
.fnt-wu-steps li + li { margin-top: 3px; }

.fnt-wu-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 14px;
}
.fnt-wu-controls .fnt-demo-ghost:disabled { opacity: .35; cursor: default; background: transparent; }
.fnt-wu-pause {
    flex: 1;
    padding: 13px;
    border: 0;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
}
</style>
