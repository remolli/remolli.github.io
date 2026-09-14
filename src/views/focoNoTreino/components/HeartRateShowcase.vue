<template>
    <div class="fnt-hr" :class="{ 'is-live': live }">
        <div class="fnt-hr-top">
            <span class="fnt-hr-title">Frequência cardíaca</span>
            <span class="fnt-hr-pro">PRO</span>
        </div>

        <div class="fnt-hr-nums">
            <div>
                <small>Média</small>
                <strong>{{ avg }} <i>bpm</i></strong>
            </div>
            <div>
                <small>Máxima</small>
                <strong>{{ max }} <i>bpm</i></strong>
            </div>
        </div>

        <!-- O gráfico: faixas de zona ao fundo, curva do batimento por cima.
             Mesma leitura do `rangeAnnotations` do fl_chart no app. -->
        <svg class="fnt-hr-chart" :viewBox="`0 0 ${W} ${H}`" role="img"
            aria-label="Gráfico de frequência cardíaca de um treino, com as faixas das cinco zonas de esforço ao fundo">
            <rect
                v-for="b in bands"
                :key="b.name"
                x="0"
                :y="b.y"
                :width="W"
                :height="b.h"
                :fill="b.color"
                opacity=".12" />
            <path class="fnt-hr-line" :d="linePath" fill="none" :stroke-dasharray="len" :stroke-dashoffset="live ? 0 : len" />
        </svg>

        <p class="fnt-hr-label">Tempo em cada zona</p>

        <div v-for="z in zonesDesc" :key="z.name" class="fnt-hr-row">
            <span class="fnt-hr-zone">{{ z.name }}</span>
            <span class="fnt-hr-track">
                <i :style="{ width: live ? z.pct + '%' : '0%', background: z.color }"></i>
            </span>
            <span class="fnt-hr-time">{{ z.label }}</span>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'

/**
 * A seção de frequência cardíaca do app, reconstruída em SVG/CSS.
 *
 * Não é screenshot: os valores saem do mesmo cálculo que roda no app, então
 * as barras de tempo por zona **de fato** correspondem à curva desenhada.
 * Zonas, cores e limites são cópia de
 * `workout-app/lib/features/health/domain/heart_rate_zones.dart` e
 * `lib/core/enums/gym_enums_l10n.dart` — se mudarem lá, mudam aqui.
 */

const W = 320
const H = 132

/** Tanaka: 208 − 0,7 × idade. Aqui, uma pessoa de 30 anos. */
const MAX_HR = Math.round(208 - 0.7 * 30)

const ZONES = [
    { name: 'Muito leve', from: 0.0, color: '#64B5F6' },
    { name: 'Leve', from: 0.6, color: '#4DB6AC' },
    { name: 'Moderada', from: 0.7, color: '#9CCC65' },
    { name: 'Intensa', from: 0.8, color: '#FFB74D' },
    { name: 'Máxima', from: 0.9, color: '#E57373' }
]

/**
 * Um treino de 45 min em pontos-chave [minuto, bpm]: aquecimento, séries
 * pesadas com pico e queda no descanso, e volta à calma. Interpolado abaixo
 * a cada 30 s — a mesma densidade que um relógio costuma entregar.
 */
const KEYFRAMES = [
    [0, 96], [3, 116], [6, 131], [8, 126], [10, 150], [12, 138],
    [15, 166], [17, 143], [20, 171], [22, 148], [25, 175], [27, 150],
    [30, 169], [33, 144], [36, 157], [38, 136], [41, 124], [45, 106]
]

const SAMPLE_STEP_MIN = 0.5

const samples = (() => {
    const out = []
    const end = KEYFRAMES[KEYFRAMES.length - 1][0]
    for (let t = 0; t <= end; t += SAMPLE_STEP_MIN) {
        let i = 0
        while (i < KEYFRAMES.length - 2 && KEYFRAMES[i + 1][0] < t) i++
        const [t0, v0] = KEYFRAMES[i]
        const [t1, v1] = KEYFRAMES[i + 1]
        const k = t1 === t0 ? 0 : (t - t0) / (t1 - t0)
        // easeInOut entre os pontos-chave: batimento não sobe em linha reta.
        const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2
        const wobble = Math.sin(t * 2.7) * 1.6
        out.push({ min: t, bpm: Math.round(v0 + (v1 - v0) * eased + wobble) })
    }
    return out
})()

const avg = Math.round(samples.reduce((s, p) => s + p.bpm, 0) / samples.length)
const max = Math.max(...samples.map((p) => p.bpm))
const min = Math.min(...samples.map((p) => p.bpm))

/** Folga de 10 bpm dos dois lados, igual ao gráfico do app. */
const loY = min - 10
const hiY = max + 10
const toY = (bpm) => H - ((bpm - loY) / (hiY - loY)) * H

const bands = computed(() =>
    ZONES.map((z, i) => {
        const nextFrom = i === ZONES.length - 1 ? null : ZONES[i + 1].from
        const top = nextFrom === null ? hiY : Math.min(hiY, nextFrom * MAX_HR)
        const bottom = Math.max(loY, z.from * MAX_HR)
        const y = toY(top)
        return { name: z.name, color: z.color, y, h: Math.max(0, toY(bottom) - y) }
    }).filter((b) => b.h > 0)
)

const linePath = computed(() => {
    const last = samples[samples.length - 1].min
    return samples
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${((p.min / last) * W).toFixed(1)},${toY(p.bpm).toFixed(1)}`)
        .join(' ')
})

/** Comprimento aproximado, só para a animação de traçado do SVG. */
const len = computed(() => Math.round(W * 2.6))

/**
 * Tempo em cada zona pelo intervalo entre amostras — não pelo número delas.
 * É a mesma regra do app: relógio não amostra em cadência constante, e contar
 * "uma amostra = um voto" faria um trecho denso dominar o gráfico.
 */
const zonesDesc = computed(() => {
    const seconds = new Array(ZONES.length).fill(0)
    for (let i = 0; i < samples.length - 1; i++) {
        const gap = (samples[i + 1].min - samples[i].min) * 60
        let z = 0
        for (let k = ZONES.length - 1; k >= 0; k--) {
            if (samples[i].bpm / MAX_HR >= ZONES[k].from) { z = k; break }
        }
        seconds[z] += gap
    }
    const total = seconds.reduce((a, b) => a + b, 0)
    return ZONES
        .map((z, i) => ({
            name: z.name,
            color: z.color,
            pct: total ? (seconds[i] / total) * 100 : 0,
            label: `${Math.round(seconds[i] / 60)}min`
        }))
        .filter((z) => z.pct > 0)
        .reverse()
})

/** Só anima quando o bloco aparece — o pai marca com [data-reveal]. */
const live = ref(false)
onMounted(() => {
    if (!('IntersectionObserver' in window)) { live.value = true; return }
    const el = document.querySelector('.fnt-hr')
    if (!el) { live.value = true; return }
    const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { live.value = true; io.disconnect() }
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0 })
    io.observe(el)
})
</script>

<style scoped>
.fnt-hr {
    padding: 18px 16px 16px;
    text-align: left;
    color: var(--fnt-text, #F4F4F6);
    font-size: 14px;
}

.fnt-hr-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}

.fnt-hr-title {
    font-weight: 700;
    font-size: 15px;
}

.fnt-hr-pro {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .08em;
    padding: 3px 8px;
    border-radius: 999px;
    color: #0A0F0C;
    background: var(--fnt-accent, #00E676);
}

.fnt-hr-nums {
    display: flex;
    gap: 26px;
    margin-bottom: 12px;
}

.fnt-hr-nums small {
    display: block;
    font-size: 11px;
    color: var(--fnt-muted, #A8A8AE);
    margin-bottom: 2px;
}

.fnt-hr-nums strong {
    font-size: 22px;
    font-weight: 700;
    line-height: 1;
}

.fnt-hr-nums i {
    font-style: normal;
    font-size: 12px;
    font-weight: 500;
    color: var(--fnt-muted, #A8A8AE);
}

.fnt-hr-chart {
    display: block;
    width: 100%;
    height: auto;
    margin-bottom: 16px;
    border-radius: 10px;
    overflow: hidden;
}

.fnt-hr-line {
    stroke: #F4F4F6;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: stroke-dashoffset 1.8s cubic-bezier(.4, 0, .2, 1);
}

.fnt-hr-label {
    margin: 0 0 10px;
    font-size: 11px;
    color: var(--fnt-muted, #A8A8AE);
}

.fnt-hr-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 7px;
}

.fnt-hr-zone {
    flex: 0 0 66px;
    font-size: 11px;
    color: var(--fnt-muted, #A8A8AE);
}

.fnt-hr-track {
    flex: 1;
    height: 7px;
    border-radius: 4px;
    background: rgba(255, 255, 255, .08);
    overflow: hidden;
}

.fnt-hr-track i {
    display: block;
    height: 100%;
    border-radius: 4px;
    width: 0;
    transition: width 1s cubic-bezier(.4, 0, .2, 1);
}

/* Escalona a entrada das barras. O índice começa em 5 porque as linhas são
   irmãs dos quatro blocos fixos acima (topo, números, gráfico e rótulo) — são
   cinco zonas, então vai até o 9. */
.fnt-hr-row:nth-child(5) .fnt-hr-track i { transition-delay: .10s; }
.fnt-hr-row:nth-child(6) .fnt-hr-track i { transition-delay: .20s; }
.fnt-hr-row:nth-child(7) .fnt-hr-track i { transition-delay: .30s; }
.fnt-hr-row:nth-child(8) .fnt-hr-track i { transition-delay: .40s; }
.fnt-hr-row:nth-child(9) .fnt-hr-track i { transition-delay: .50s; }

.fnt-hr-time {
    flex: 0 0 38px;
    text-align: right;
    font-size: 11px;
    color: var(--fnt-muted, #A8A8AE);
}

@media (prefers-reduced-motion: reduce) {
    .fnt-hr-line,
    .fnt-hr-track i { transition: none; }
}
</style>
