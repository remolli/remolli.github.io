<template>
    <div class="fnt-demo fnt-cc" @input.once="markStart" @click.once="markStart">
        <div class="fnt-demo-top">
            <div>
                <small>Calculadora do app</small>
                <strong>Quanto você gastou de verdade?</strong>
            </div>
        </div>

        <p class="fnt-demo-label">Você</p>
        <div class="fnt-cc-me">
            <label>
                <span>Peso</span>
                <input v-model.number="athlete.weightKg" type="number" inputmode="decimal" min="35" max="200" step="1" aria-label="Peso em kg" />
                <i>kg</i>
            </label>
            <label>
                <span>Altura</span>
                <input v-model.number="athlete.heightCm" type="number" inputmode="numeric" min="120" max="220" step="1" aria-label="Altura em cm" />
                <i>cm</i>
            </label>
            <label>
                <span>Idade</span>
                <input v-model.number="athlete.age" type="number" inputmode="numeric" min="12" max="100" step="1" aria-label="Idade em anos" />
                <i>anos</i>
            </label>
            <div class="fnt-cc-sex" role="group" aria-label="Sexo">
                <button type="button" :class="{ 'is-on': athlete.sex === 'male' }" :aria-pressed="athlete.sex === 'male'" @click="athlete.sex = 'male'">Homem</button>
                <button type="button" :class="{ 'is-on': athlete.sex === 'female' }" :aria-pressed="athlete.sex === 'female'" @click="athlete.sex = 'female'">Mulher</button>
            </div>
        </div>

        <p class="fnt-demo-label">O treino</p>
        <div class="fnt-demo-chips fnt-cc-mods" role="group" aria-label="Modalidade">
            <button
                v-for="m in MODALITIES"
                :key="m.key"
                type="button"
                class="fnt-demo-chip"
                :class="{ 'is-on': mod === m.key }"
                :aria-pressed="mod === m.key"
                @click="mod = m.key">
                {{ m.label }}
            </button>
        </div>

        <div class="fnt-cc-sliders">
            <label v-for="s in sliders" :key="s.key">
                <span>{{ s.label }} <b>{{ fmt(params[s.key], s.decimals) }} {{ s.unit }}</b></span>
                <input v-model.number="params[s.key]" type="range" :min="s.min" :max="s.max" :step="s.step" :aria-label="s.label" />
            </label>
            <label>
                <span>Duração <b>{{ minutes }} min</b></span>
                <input v-model.number="minutes" type="range" min="5" max="90" step="5" aria-label="Duração em minutos" />
            </label>
        </div>

        <!-- O mesmo card laranja do resumo de cárdio do app -->
        <div class="fnt-cc-card" aria-live="polite">
            <span class="fnt-cc-fire" aria-hidden="true">🔥</span>
            <strong>{{ Math.round(res.kcal) }} kcal</strong>
            <small>{{ Math.round(res.netKcal) }} kcal acima do seu gasto em repouso</small>
        </div>
        <div class="fnt-cc-stats">
            <div><b>{{ minutes }}:00</b><span>Tempo</span></div>
            <div v-if="res.distanceKm > 0"><b>{{ fmt(res.distanceKm, 2) }} km</b><span>Distância</span></div>
            <div v-if="res.paceMinPerKm"><b>{{ pace }}</b><span>Ritmo médio</span></div>
            <div><b>{{ fmt(res.avgMet, 1) }} MET</b><span>Intensidade</span></div>
        </div>

        <p class="fnt-cc-compare">
            O mesmo treino para alguém de <b>{{ other.weightKg }} kg</b>: {{ Math.round(otherRes.kcal) }} kcal.
            É por isso que o número genérico do painel erra — ele não sabe quem está em cima do aparelho.
        </p>

        <StoreButtons location="demo_calorias" center />
        <p class="fnt-demo-hint">Equações do ACSM, as mesmas do app. Com o relógio conectado, o app usa o seu batimento real.</p>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import { track } from '@/views/focoNoTreino/composables/useReveal.js'
import { session } from '@/views/focoNoTreino/domain/cardioEnergy.js'

const MODALITIES = [
    { key: 'treadmill', label: 'Esteira' },
    { key: 'walking', label: 'Caminhada' },
    { key: 'running', label: 'Corrida' },
    { key: 'bike', label: 'Bike' },
    { key: 'stairs', label: 'Escada' }
]

// Faixas por modalidade. Esteira, bike e escada são de academia (`machine`);
// caminhada e corrida, ao ar livre — como os padrões do app.
const SLIDERS = {
    treadmill: [
        { key: 'speedKmh', label: 'Velocidade', unit: 'km/h', min: 3, max: 16, step: 0.5, decimals: 1 },
        { key: 'inclinePct', label: 'Inclinação', unit: '%', min: 0, max: 15, step: 1, decimals: 0 }
    ],
    walking: [{ key: 'speedKmh', label: 'Velocidade', unit: 'km/h', min: 3, max: 7, step: 0.5, decimals: 1 }],
    running: [{ key: 'speedKmh', label: 'Velocidade', unit: 'km/h', min: 6, max: 18, step: 0.5, decimals: 1 }],
    bike: [
        { key: 'resistanceLevel', label: 'Nível de resistência', unit: '', min: 1, max: 20, step: 1, decimals: 0 },
        { key: 'cadenceRpm', label: 'Cadência', unit: 'rpm', min: 50, max: 110, step: 5, decimals: 0 }
    ],
    stairs: [{ key: 'stepsPerMin', label: 'Ritmo', unit: 'degraus/min', min: 30, max: 90, step: 5, decimals: 0 }]
}
const MACHINE = { treadmill: true, walking: false, running: false, bike: true, stairs: true }
const DEFAULTS = {
    treadmill: { speedKmh: 6, inclinePct: 3 },
    walking: { speedKmh: 5 },
    running: { speedKmh: 10 },
    bike: { resistanceLevel: 8, cadenceRpm: 75 },
    stairs: { stepsPerMin: 60 }
}

const athlete = reactive({ weightKg: 75, heightCm: 172, age: 30, sex: 'male' })
const mod = ref('treadmill')
const params = reactive({ ...DEFAULTS.treadmill })
const minutes = ref(30)

watch(mod, (m) => {
    Object.keys(params).forEach((k) => delete params[k])
    Object.assign(params, DEFAULTS[m])
})

const sliders = computed(() => SLIDERS[mod.value])

/** Campo vazio ou absurdo enquanto a pessoa digita não pode virar NaN na tela. */
function safeAthlete(a) {
    const n = (v, lo, hi, d) => (Number.isFinite(v) && v >= lo && v <= hi ? v : d)
    return {
        weightKg: n(a.weightKg, 35, 200, 75),
        heightCm: n(a.heightCm, 120, 220, 172),
        age: n(a.age, 12, 100, 30),
        sex: a.sex
    }
}

const p = computed(() => ({ modality: mod.value, machine: MACHINE[mod.value], ...params }))
const res = computed(() => session(p.value, safeAthlete(athlete), minutes.value))

// Comparação com um corpo diferente: 20 kg a menos (ou a mais, para quem é leve).
const other = computed(() => {
    const a = safeAthlete(athlete)
    return { ...a, weightKg: a.weightKg >= 70 ? a.weightKg - 20 : a.weightKg + 20 }
})
const otherRes = computed(() => session(p.value, other.value, minutes.value))

const fmt = (v, d = 0) => (Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : '—')
const pace = computed(() => {
    const t = res.value.paceMinPerKm
    if (!t) return ''
    const m = Math.floor(t)
    const s = Math.round((t - m) * 60)
    return s === 60 ? `${m + 1}'00"/km` : `${m}'${String(s).padStart(2, '0')}"/km`
})

let started = false
function markStart() {
    if (started) return
    started = true
    track('demo_start', { demo: 'calorias', page: 'foco-no-treino' })
}
</script>

<style scoped>
.fnt-cc-me {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 16px;
}
.fnt-cc-me label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 10px 12px;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
}
.fnt-cc-me span { font-size: .74rem; color: var(--fnt-muted); }
.fnt-cc-me i { font-style: normal; font-size: .74rem; color: var(--fnt-muted); }
.fnt-cc-me input {
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--fnt-text);
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1.15rem;
    font-variant-numeric: tabular-nums;
    outline: none;
}
.fnt-cc-me input:focus-visible { box-shadow: 0 2px 0 var(--fnt-accent); }
.fnt-cc-sex {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}
.fnt-cc-sex button {
    padding: 10px;
    border-radius: var(--fnt-r-md);
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface);
    color: var(--fnt-muted);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .9rem;
    cursor: pointer;
}
.fnt-cc-sex button.is-on {
    background: rgba(255, 138, 61, .14);
    border-color: rgba(255, 138, 61, .55);
    color: #FF8A3D;
}

.fnt-cc-mods { margin-bottom: 14px; }
.fnt-cc-mods .fnt-demo-chip { padding: 9px 13px; font-size: .84rem; }
.fnt-cc-mods .fnt-demo-chip.is-on {
    background: rgba(255, 138, 61, .14);
    border-color: rgba(255, 138, 61, .55);
    color: #FF8A3D;
}

.fnt-cc-sliders {
    display: grid;
    gap: 12px;
    margin-bottom: 16px;
}
.fnt-cc-sliders label { display: block; }
.fnt-cc-sliders span {
    display: flex;
    justify-content: space-between;
    font-size: .86rem;
    color: var(--fnt-muted);
    margin-bottom: 6px;
}
.fnt-cc-sliders b {
    font-family: 'Alexandria', sans-serif;
    color: var(--fnt-text);
    font-variant-numeric: tabular-nums;
}
.fnt-cc-sliders input[type='range'] {
    width: 100%;
    accent-color: #FF8A3D;
}

.fnt-cc-card {
    padding: 22px 16px;
    border-radius: var(--fnt-r-lg);
    text-align: center;
    background: linear-gradient(160deg, #FF9F5A, #FF7A2B);
    color: #fff;
    box-shadow: 0 14px 34px -10px rgba(255, 138, 61, .55);
}
.fnt-cc-fire { display: block; font-size: 1.3rem; margin-bottom: 4px; }
.fnt-cc-card strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 2.3rem;
    letter-spacing: -1px;
    font-variant-numeric: tabular-nums;
}
.fnt-cc-card small { font-size: .86rem; font-weight: 700; opacity: .92; }

.fnt-cc-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
    gap: 8px;
    margin-top: 10px;
    padding: 12px;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
    text-align: center;
}
.fnt-cc-stats b {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: .98rem;
    color: var(--fnt-accent);
    font-variant-numeric: tabular-nums;
}
.fnt-cc-stats span { font-size: .72rem; color: var(--fnt-muted); }

.fnt-cc-compare {
    margin: 14px 0 14px;
    font-size: .88rem;
    line-height: 1.5;
    color: var(--fnt-muted);
}
.fnt-cc-compare b { color: var(--fnt-text); }
</style>
