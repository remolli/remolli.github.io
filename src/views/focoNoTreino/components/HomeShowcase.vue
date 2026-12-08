<template>
    <div class="fnt-home" :class="{ 'is-in': shown }">
        <header class="fnt-home-head">
            <div>
                <small>Bom dia 👋</small>
                <strong>Hora de treinar</strong>
            </div>
            <span class="fnt-home-lvl">Nv 7</span>
        </header>

        <!-- Sequência semanal -->
        <section class="fnt-home-card fnt-home-streak">
            <div class="fnt-home-row">
                <span class="fnt-home-fire">🔥 {{ weeks }} sem</span>
                <small>Meta da semana: 2 de 3</small>
            </div>
            <div class="fnt-home-dots" aria-hidden="true">
                <span v-for="(d, i) in DAYS" :key="d" :class="{ 'is-on': i === 0 || i === 2, 'is-today': i === 4 }">{{ d }}</span>
            </div>
        </section>

        <!-- Programa guiado -->
        <section class="fnt-home-card fnt-home-program">
            <small>Começando na musculação</small>
            <strong>Semana 2 de 4 · Treino 5 de 12</strong>
            <div class="fnt-home-track"><i :style="{ width: shown ? '33%' : '0%' }"></i></div>
        </section>

        <!-- Seu progresso -->
        <section class="fnt-home-card">
            <small class="fnt-home-title">Seu progresso</small>
            <ul class="fnt-home-list">
                <li>✅ 4 semanas cumpridas</li>
                <li>🏋️ 11 treinos feitos</li>
                <li>📈 Supino: força +18% desde o começo</li>
            </ul>
        </section>

        <!-- Próximo treino -->
        <section class="fnt-home-card fnt-home-next">
            <small class="fnt-home-title">Próximo treino</small>
            <strong>Treino B · Corpo inteiro</strong>
            <span>6 exercícios · ~45 min</span>
            <a class="fnt-home-btn" href="#experimente" @click.prevent="goSim">Começar treino</a>
        </section>

        <nav class="fnt-home-tabs" aria-hidden="true">
            <span class="is-on">Início</span><span>Treinos</span><span>Histórico</span><span>Progresso</span>
        </nav>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

/**
 * A Home do app (versão 1.4), reconstruída em HTML para o hero — no lugar da
 * captura antiga, que ainda mostrava a sequência diária. Os cartões seguem
 * `workout-app/lib/features/home/` (sequência semanal, programa guiado,
 * "Seu progresso" e próximo treino); os números são de uma pessoa de
 * exemplo, coerentes entre si (3x por semana, 4 treinos feitos → semana 2).
 */
const DAYS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
const weeks = ref(0)
const shown = ref(false)
let raf = null

function goSim() {
    const el = document.getElementById('experimente')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
    shown.value = true
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { weeks.value = 5; return }
    const t0 = performance.now()
    const step = (now) => {
        const k = Math.min(1, (now - t0) / 900)
        weeks.value = Math.round(5 * k)
        if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
})

onUnmounted(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.fnt-home {
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
    padding-top: 30px;
    font-size: 12px;
    color: var(--fnt-text);
    text-align: left;
}

.fnt-home-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px 4px;
}
.fnt-home-head small { display: block; color: var(--fnt-muted); font-size: 11px; }
.fnt-home-head strong {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 17px;
    letter-spacing: -.4px;
}
.fnt-home-lvl {
    padding: 4px 9px;
    border-radius: 999px;
    background: rgba(139, 92, 246, .16);
    color: #A78BFA;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 11px;
}

.fnt-home-card {
    padding: 10px 12px;
    border-radius: 16px;
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
    opacity: 0;
    transform: translateY(10px);
    transition: opacity .5s ease, transform .5s cubic-bezier(.22, 1, .36, 1);
}
.fnt-home.is-in .fnt-home-card { opacity: 1; transform: none; }
.fnt-home.is-in .fnt-home-card:nth-of-type(2) { transition-delay: .08s; }
.fnt-home.is-in .fnt-home-card:nth-of-type(3) { transition-delay: .16s; }
.fnt-home.is-in .fnt-home-card:nth-of-type(4) { transition-delay: .24s; }
.fnt-home.is-in .fnt-home-card:nth-of-type(5) { transition-delay: .32s; }

.fnt-home-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.fnt-home-row small { color: var(--fnt-muted); font-size: 11px; }
.fnt-home-fire {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 15px;
    color: #FF8A3D;
    font-variant-numeric: tabular-nums;
}
.fnt-home-dots {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    margin-top: 8px;
}
.fnt-home-dots span {
    display: grid;
    place-items: center;
    height: 22px;
    border-radius: 7px;
    background: var(--fnt-surface-high);
    color: var(--fnt-muted);
    font-size: 10px;
    font-weight: 700;
}
.fnt-home-dots span.is-on { background: var(--fnt-accent); color: var(--fnt-on-accent); }
.fnt-home-dots span.is-today { box-shadow: inset 0 0 0 1.5px var(--fnt-accent); color: var(--fnt-text); }

.fnt-home-program {
    background: linear-gradient(135deg, rgba(139, 92, 246, .22), var(--fnt-surface) 70%);
    border-color: rgba(139, 92, 246, .35);
}
.fnt-home-program small { color: #A78BFA; font-weight: 700; font-size: 10.5px; }
.fnt-home-program strong {
    display: block;
    margin: 2px 0 7px;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 13px;
}
.fnt-home-track { height: 5px; border-radius: 999px; background: var(--fnt-surface-high); overflow: hidden; }
.fnt-home-track i {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: #8B5CF6;
    transition: width 1s .4s cubic-bezier(.22, 1, .36, 1);
}

.fnt-home-title {
    display: block;
    margin-bottom: 4px;
    color: var(--fnt-muted);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: .5px;
    text-transform: uppercase;
}
.fnt-home-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 3px; font-size: 11.5px; }

.fnt-home-next strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 13.5px;
}
.fnt-home-next > span { color: var(--fnt-muted); font-size: 11px; }
.fnt-home-btn {
    display: block;
    margin-top: 8px;
    padding: 9px;
    border-radius: 12px;
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
    text-align: center;
    text-decoration: none;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 12.5px;
    box-shadow: var(--fnt-glow);
}

.fnt-home-tabs {
    display: flex;
    justify-content: space-around;
    margin-top: auto;
    padding: 8px 0 2px;
    border-top: 1px solid var(--fnt-border);
    color: var(--fnt-muted);
    font-size: 9.5px;
    font-weight: 700;
}
.fnt-home-tabs .is-on { color: var(--fnt-accent); }

@media (prefers-reduced-motion: reduce) {
    .fnt-home-card, .fnt-home-track i { transition: none; }
}
</style>
