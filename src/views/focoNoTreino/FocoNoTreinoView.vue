<template>
<div class="fnt-page" :class="{ 'is-animated': animate }">

    <!-- Barra fixa: a marca some da vista ao rolar, o CTA nunca. -->
    <header class="fnt-topbar">
        <a class="fnt-topbar-brand" href="#topo" @click.prevent="scrollTo('topo')">
            <LogoMark :size="28" />
            <span>{{ c.brand.name }}</span>
        </a>
        <button type="button" class="fnt-topbar-cta" @click="scrollTo('baixar')">
            Baixar grátis
        </button>
    </header>

    <!-- 1 · HERO -->
    <section id="topo" class="fnt-hero">
        <div class="fnt-hero-glow" aria-hidden="true"></div>
        <div class="fnt-wrap fnt-hero-grid">
            <div class="fnt-hero-copy">
                <p class="fnt-eyebrow" data-reveal>{{ c.hero.eyebrow }}</p>
                <h1 class="fnt-h1" data-reveal>
                    <span v-for="line in c.hero.title" :key="line">{{ line }}<br></span>
                    <span class="fnt-accent">{{ c.hero.titleAccent }}</span>
                </h1>
                <p class="fnt-lead" data-reveal>{{ c.hero.subtitle }}</p>

                <div data-reveal>
                    <StoreButtons location="hero" large />
                </div>

                <ul class="fnt-badges" data-reveal>
                    <li v-for="b in c.hero.badges" :key="b">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M4 12.5l5 5L20 6.5"/>
                        </svg>
                        {{ b }}
                    </li>
                </ul>
            </div>

            <div class="fnt-hero-phone" data-reveal>
                <PhoneMockup :src="img[c.hero.image]" :alt="c.hero.alt" glow="#00E676" eager />
            </div>
        </div>
    </section>

    <!-- 2 · PROVA EM NÚMEROS -->
    <section class="fnt-stats">
        <div class="fnt-wrap fnt-stats-grid">
            <div v-for="s in c.stats" :key="s.label" class="fnt-stat" data-reveal>
                <strong><span :data-count="s.value">0</span>{{ s.suffix }}</strong>
                <span>{{ s.label }}</span>
            </div>
        </div>
    </section>

    <!-- 3 · SIMULADOR -->
    <section id="experimente" class="fnt-sec fnt-sec-sim">
        <div class="fnt-wrap fnt-sim-grid">
            <div class="fnt-sim-copy" data-reveal>
                <p class="fnt-kicker">{{ c.simulator.kicker }}</p>
                <h2 class="fnt-h2">{{ c.simulator.title }}</h2>
                <p class="fnt-body">{{ c.simulator.subtitle }}</p>
            </div>
            <div data-reveal>
                <SetSimulator :hint="c.simulator.hint" />
            </div>
        </div>
    </section>

    <!-- 4 · PILARES -->
    <section class="fnt-sec">
        <div class="fnt-wrap">
            <div
                v-for="(p, i) in c.pillars"
                :key="p.title"
                class="fnt-pillar"
                :class="{ 'is-flipped': i % 2 === 1 }">
                <div class="fnt-pillar-copy" data-reveal>
                    <p class="fnt-kicker" :style="{ color: p.accent }">{{ p.kicker }}</p>
                    <h2 class="fnt-h2">{{ p.title }}</h2>
                    <p class="fnt-body">{{ p.text }}</p>
                </div>
                <div class="fnt-pillar-phone" data-reveal>
                    <PhoneMockup v-if="p.component === 'heart-rate'" :alt="p.alt" :glow="p.accent">
                        <HeartRateShowcase />
                    </PhoneMockup>
                    <!-- Telas interativas: cartão solto, como o simulador de séries -->
                    <div v-else-if="p.component" class="fnt-pillar-demo" :style="{ '--demo-glow': p.accent }">
                        <component :is="demos[p.component]" />
                    </div>
                    <PhoneMockup v-else :src="img[p.image]" :alt="p.alt" :glow="p.accent" />
                </div>
            </div>
        </div>
    </section>

    <!-- 5 · GALERIA -->
    <section class="fnt-sec fnt-gallery">
        <div class="fnt-wrap">
            <h2 class="fnt-h2 fnt-center" data-reveal>{{ c.gallery.title }}</h2>
            <p class="fnt-body fnt-center" data-reveal>{{ c.gallery.subtitle }}</p>
        </div>
        <div class="fnt-scroller">
            <figure v-for="g in c.gallery.items" :key="g.image" class="fnt-scroller-item" data-reveal>
                <PhoneMockup :src="img[g.image]" :alt="g.alt" />
                <figcaption>
                    <strong>{{ g.caption }}</strong>
                    <span>{{ g.text }}</span>
                </figcaption>
            </figure>
        </div>
    </section>

    <!-- 6 · DIFERENCIAIS -->
    <section class="fnt-sec">
        <div class="fnt-wrap">
            <h2 class="fnt-h2 fnt-center" data-reveal>{{ c.differentials.title }}</h2>
            <div class="fnt-diffs">
                <article v-for="d in c.differentials.items" :key="d.title" class="fnt-diff" data-reveal>
                    <span class="fnt-diff-ico" v-html="icons[d.icon]"></span>
                    <h3>{{ d.title }}</h3>
                    <p>{{ d.text }}</p>
                </article>
            </div>
        </div>
    </section>

    <!-- 7 · PLANOS -->
    <PlansSection :plans="c.plans" />

    <!-- 8 · CTA FINAL -->
    <section id="baixar" class="fnt-final">
        <div class="fnt-final-glow" aria-hidden="true"></div>
        <div class="fnt-wrap fnt-center">
            <LogoMark :size="56" class="fnt-final-logo" />
            <h2 class="fnt-h1 fnt-final-title" data-reveal>{{ c.finalCta.title }}</h2>
            <p class="fnt-lead fnt-center" data-reveal>{{ c.finalCta.subtitle }}</p>
            <div data-reveal>
                <StoreButtons location="final" large center />
            </div>
        </div>
    </section>

    <!-- 9 · RODAPÉ -->
    <footer class="fnt-footer">
        <div class="fnt-wrap fnt-footer-inner">
            <div class="fnt-footer-brand">
                <LogoMark :size="22" />
                <span>{{ c.brand.name }}</span>
                <small>· {{ c.brand.company }}</small>
            </div>
            <nav class="fnt-footer-links">
                <router-link to="/privacidade/foco-no-treino">{{ c.footer.privacy }}</router-link>
                <router-link to="/">{{ c.footer.portfolio }}</router-link>
            </nav>
        </div>
    </footer>

</div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import LogoMark from '@/views/focoNoTreino/components/LogoMark.vue'
import PhoneMockup from '@/views/focoNoTreino/components/PhoneMockup.vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import SetSimulator from '@/views/focoNoTreino/components/SetSimulator.vue'
import HeartRateShowcase from '@/views/focoNoTreino/components/HeartRateShowcase.vue'
import PlansSection from '@/views/focoNoTreino/components/PlansSection.vue'
import PlanBuilder from '@/views/focoNoTreino/components/PlanBuilder.vue'
import WeeklyStreakDemo from '@/views/focoNoTreino/components/WeeklyStreakDemo.vue'
import ProgressionDemo from '@/views/focoNoTreino/components/ProgressionDemo.vue'
import WarmupGuide from '@/views/focoNoTreino/components/WarmupGuide.vue'
import CardioCalculator from '@/views/focoNoTreino/components/CardioCalculator.vue'
import '@/views/focoNoTreino/components/demo.css'
import content from '@/views/focoNoTreino/content/landing.js'
import { useReveal, useScrollDepth } from '@/views/focoNoTreino/composables/useReveal.js'

const c = content

// O estado inicial escondido do reveal só entra se houver IntersectionObserver
// para desfazê-lo. Sem isso, um JS quebrado deixaria a página em branco — o pior
// desfecho possível para uma landing que recebe tráfego pago.
const animate = typeof window !== 'undefined' && 'IntersectionObserver' in window

// Mapa explícito: o webpack resolve cada arquivo em build, sem require dinâmico.
// As capturas são da versão 1.5, tiradas do app por
// workout-app/integration_test/store_shots_test.dart, com dados de exemplo.
const img = {
    'inicio': require('@/assets/foco-no-treino/inicio.webp'),
    'corrida': require('@/assets/foco-no-treino/corrida.webp'),
    'corrida-resumo': require('@/assets/foco-no-treino/corrida-resumo.webp'),
    'semana': require('@/assets/foco-no-treino/semana.webp'),
    'trocar-exercicio': require('@/assets/foco-no-treino/trocar-exercicio.webp'),
    'progresso-recordes': require('@/assets/foco-no-treino/progresso-recordes.webp'),
    'progresso-evolucao': require('@/assets/foco-no-treino/progresso-evolucao.webp'),
    'progresso-corpo': require('@/assets/foco-no-treino/progresso-corpo.webp'),
    'treinos-salvos': require('@/assets/foco-no-treino/treinos-salvos.webp'),
    'relatorio-pdf': require('@/assets/foco-no-treino/relatorio-pdf.webp')
}

/** Telas interativas dos pilares, pela chave `component` de content/landing.js. */
const demos = {
    plan: PlanBuilder,
    streak: WeeklyStreakDemo,
    progression: ProgressionDemo,
    warmup: WarmupGuide,
    cardio: CardioCalculator
}

const icons = {
    offline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01M2 2l20 20"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s4 4.5 4 8a4 4 0 0 1-8 0c0-1 .5-2 .5-2S6 11 6 14a6 6 0 0 0 12 0c0-5-6-12-6-12z"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="4"/><path d="M8 12h2l1.5-3 2 6 1.5-3h1.5"/></svg>'
}

function scrollTo(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

useReveal()
useScrollDepth()

// O index.html do portfólio traz título/idioma próprios; a rota tem os seus e
// devolve os originais ao sair. Mesmo padrão de PrivacyPolicyView.vue.
const originalTitle = document.title

onMounted(() => {
    document.title = c.meta.documentTitle
    document.documentElement.setAttribute('lang', c.meta.htmlLang)
    document.body.classList.add('fnt-body')
})

onUnmounted(() => {
    document.title = originalTitle
    document.body.classList.remove('fnt-body')
})
</script>

<style scoped>
/* ─── Tokens: cópia direta de workout-app/lib/core/theme/app_theme.dart ─── */
.fnt-page {
    --fnt-bg: #0E0E10;
    --fnt-surface-low: #161618;
    --fnt-surface: #1A1A1D;
    --fnt-surface-high: #1F1F23;
    --fnt-text: #F4F4F6;
    --fnt-muted: #A8A8AE;
    --fnt-accent: #00E676;
    --fnt-on-accent: #0A0F0C;
    --fnt-border: rgba(255, 255, 255, .07);
    --fnt-border-strong: rgba(255, 255, 255, .14);

    --fnt-r-sm: 12px;
    --fnt-r-md: 16px;
    --fnt-r-lg: 22px;
    --fnt-r-xl: 30px;

    --fnt-glow: 0 10px 26px -6px rgba(0, 230, 118, .40);

    position: relative;
    background: var(--fnt-bg);
    color: var(--fnt-text);
    font-family: 'Nunito Sans', sans-serif;
    text-align: left;
    overflow-x: hidden;
}

/* App.vue impõe Montserrat em h1..h6 com !important — a especificidade daqui vence. */
.fnt-page :is(h1, h2, h3, h4, h5, h6) {
    font-family: 'Alexandria', 'Montserrat', sans-serif !important;
    font-weight: 800 !important;
    letter-spacing: -.5px;
    margin: 0;
}

.fnt-wrap {
    width: 100%;
    max-width: 1140px;
    margin-inline: auto;
    padding-inline: 20px;
}
.fnt-center { text-align: center; }
.fnt-accent { color: var(--fnt-accent); }

.fnt-h1 {
    font-size: clamp(2.15rem, 6.2vw, 3.85rem);
    line-height: 1.06;
}
.fnt-h2 {
    font-size: clamp(1.65rem, 3.6vw, 2.5rem);
    line-height: 1.14;
    margin-bottom: 14px !important;
}
.fnt-lead {
    font-size: clamp(1rem, 1.7vw, 1.16rem);
    line-height: 1.62;
    color: var(--fnt-muted);
    max-width: 48ch;
}
.fnt-center.fnt-lead { margin-inline: auto; }
.fnt-body {
    font-size: 1.02rem;
    line-height: 1.65;
    color: var(--fnt-muted);
    max-width: 46ch;
}
.fnt-center.fnt-body { margin-inline: auto; }
.fnt-eyebrow,
.fnt-kicker {
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .78rem;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: var(--fnt-accent);
    margin-bottom: 14px;
}

/* Reveal ao rolar — só quando .is-animated garante que há quem o desfaça. */
.fnt-page.is-animated [data-reveal] {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity .6s ease, transform .6s cubic-bezier(.22, 1, .36, 1);
}
.fnt-page.is-animated [data-reveal].is-visible {
    opacity: 1;
    transform: none;
}

/* ─── Barra fixa ─── */
.fnt-topbar {
    position: sticky;
    top: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 20px;
    background: rgba(14, 14, 16, .78);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--fnt-border);
}
.fnt-topbar-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--fnt-accent);
    text-decoration: none;
}
.fnt-topbar-brand span {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1rem;
    letter-spacing: -.3px;
    color: var(--fnt-text);
}
.fnt-topbar-cta {
    padding: 9px 20px;
    border: 0;
    border-radius: 999px;
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .9rem;
    cursor: pointer;
    transition: filter .2s ease, transform .12s ease;
}
.fnt-topbar-cta:hover { filter: brightness(1.08); }
.fnt-topbar-cta:active { transform: scale(.97); }

/* ─── Hero ─── */
.fnt-hero {
    position: relative;
    padding: clamp(48px, 8vw, 92px) 0 clamp(56px, 8vw, 96px);
    /* mesmo gradiente 135° de app_hero_gradient.dart */
    background: linear-gradient(135deg, rgba(0, 230, 118, .13), var(--fnt-bg) 52%);
    overflow: hidden;
}
/* ...e o brilho circular deslocado para fora do canto superior direito */
.fnt-hero-glow {
    position: absolute;
    top: -32%;
    right: -18%;
    width: 72vmin;
    height: 72vmin;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0, 230, 118, .30), transparent 70%);
    filter: blur(40px);
    pointer-events: none;
}
.fnt-hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.05fr .95fr;
    gap: clamp(28px, 5vw, 60px);
    align-items: center;
}
.fnt-hero-copy .fnt-lead { margin: 22px 0 30px; }

.fnt-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 20px;
    list-style: none;
    margin: 26px 0 0;
    padding: 0;
}
.fnt-badges li {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: .92rem;
    color: var(--fnt-muted);
}
.fnt-badges svg {
    width: 15px;
    height: 15px;
    color: var(--fnt-accent);
    flex: none;
}

/* ─── Números ─── */
.fnt-stats {
    border-block: 1px solid var(--fnt-border);
    background: var(--fnt-surface-low);
    padding: clamp(28px, 4vw, 44px) 0;
}
.fnt-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
}
.fnt-stat { text-align: center; }
.fnt-stat strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: clamp(2rem, 4.4vw, 3rem);
    line-height: 1;
    letter-spacing: -1px;
    color: var(--fnt-accent);
    font-variant-numeric: tabular-nums;
}
/* Só o rótulo — o filho direto. Sem o `>` esta regra também acertava o
   <span data-count> dentro do <strong> e quebrava o número em duas linhas. */
.fnt-stat > span {
    display: block;
    margin-top: 8px;
    font-size: .88rem;
    line-height: 1.4;
    color: var(--fnt-muted);
}
.fnt-stat strong span {
    font: inherit;
    color: inherit;
}

/* ─── Seções ─── */
.fnt-sec { padding: clamp(56px, 7.5vw, 96px) 0; }

.fnt-sim-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(32px, 5vw, 64px);
    align-items: center;
}
.fnt-sec-sim {
    background:
        radial-gradient(60% 70% at 15% 40%, rgba(0, 230, 118, .09), transparent 70%),
        var(--fnt-bg);
}

/* ─── Pilares ─── */
.fnt-pillar {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(28px, 5vw, 70px);
    align-items: center;
    padding: clamp(28px, 3.5vw, 44px) 0;
}
.fnt-pillar.is-flipped .fnt-pillar-copy { order: 2; }
.fnt-pillar-phone { display: flex; justify-content: center; }
/* O brilho atrás do cartão interativo, na cor do pilar — mesma leitura do
   brilho atrás do celular nos pilares com captura. */
.fnt-pillar-demo {
    position: relative;
    width: 100%;
    max-width: 420px;
}
.fnt-pillar-demo::before {
    content: '';
    position: absolute;
    inset: 10% -10% 10%;
    background: radial-gradient(closest-side, var(--demo-glow, #00E676), transparent 72%);
    opacity: .16;
    filter: blur(44px);
    pointer-events: none;
}

/* ─── Galeria ─── */
.fnt-gallery { padding-bottom: clamp(48px, 7vw, 84px); }
.fnt-gallery .fnt-h2 { margin-bottom: 10px !important; }
.fnt-scroller {
    display: flex;
    gap: 24px;
    margin-top: 44px;
    padding: 4px 20px 24px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    justify-content: center;
    /* `safe` evita que o primeiro item seja cortado quando a lista transborda */
    justify-content: safe center;
    scrollbar-width: thin;
    scrollbar-color: var(--fnt-border-strong) transparent;
}
.fnt-scroller::-webkit-scrollbar { height: 6px; }
.fnt-scroller::-webkit-scrollbar-thumb {
    background: var(--fnt-border-strong);
    border-radius: 999px;
}
.fnt-scroller-item {
    flex: 0 0 230px;
    margin: 0;
    scroll-snap-align: center;
}
.fnt-scroller-item figcaption {
    margin-top: 18px;
    text-align: center;
}
.fnt-scroller-item figcaption strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    margin-bottom: 4px;
}
.fnt-scroller-item figcaption span {
    font-size: .87rem;
    line-height: 1.45;
    color: var(--fnt-muted);
}

/* ─── Diferenciais ─── */
.fnt-diffs {
    display: grid;
    /* auto-fit, e não `repeat(3, 1fr)`: com o 4º card (relógio) o número fixo
       deixava o último sozinho numa linha inteira. Assim a grade vira 2×2 ou
       4×1 conforme a largura, sem media query nova. */
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 20px;
    margin-top: 44px;
}
.fnt-diff {
    padding: 28px;
    border-radius: var(--fnt-r-lg);
    border: 1px solid var(--fnt-border);
    background: var(--fnt-surface);
}
.fnt-diff-ico {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    margin-bottom: 18px;
    border-radius: var(--fnt-r-sm);
    background: rgba(0, 230, 118, .12);
    color: var(--fnt-accent);
}
.fnt-diff-ico :deep(svg) { width: 23px; height: 23px; }
.fnt-diff h3 {
    font-size: 1.18rem;
    margin-bottom: 10px !important;
}
.fnt-diff p {
    margin: 0;
    font-size: .96rem;
    line-height: 1.6;
    color: var(--fnt-muted);
}

/* ─── CTA final ─── */
.fnt-final {
    position: relative;
    padding: clamp(64px, 9vw, 118px) 0;
    border-top: 1px solid var(--fnt-border);
    background: linear-gradient(180deg, var(--fnt-bg), rgba(0, 230, 118, .09));
    overflow: hidden;
}
.fnt-final-glow {
    position: absolute;
    bottom: -46%;
    left: 50%;
    transform: translateX(-50%);
    width: 90vmin;
    height: 90vmin;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0, 230, 118, .26), transparent 70%);
    filter: blur(50px);
    pointer-events: none;
}
.fnt-final .fnt-wrap { position: relative; }
.fnt-final-logo {
    margin: 0 auto 26px;
    color: var(--fnt-accent);
}
.fnt-final-title { max-width: 15ch; margin-inline: auto !important; }
.fnt-final .fnt-lead { margin: 20px auto 34px; }

/* ─── Rodapé ─── */
.fnt-footer {
    padding: 30px 0;
    border-top: 1px solid var(--fnt-border);
    background: var(--fnt-bg);
}
.fnt-footer-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}
.fnt-footer-brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    color: var(--fnt-accent);
    font-size: .92rem;
}
.fnt-footer-brand span {
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    color: var(--fnt-text);
}
.fnt-footer-brand small { color: var(--fnt-muted); }
.fnt-footer-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
}
.fnt-footer-links a {
    color: var(--fnt-muted);
    font-size: .9rem;
    text-decoration: none;
    transition: color .2s ease;
}
.fnt-footer-links a:hover { color: var(--fnt-accent); }

/* ─── Responsivo ─── */
@media (max-width: 900px) {
    .fnt-hero-grid,
    .fnt-sim-grid,
    .fnt-pillar,
    .fnt-pillar.is-flipped {
        grid-template-columns: 1fr;
    }
    /* No celular a ordem é headline → CTA → aparelho: o botão fica acima da dobra. */
    .fnt-hero-phone { order: 2; margin-top: 8px; }
    .fnt-pillar-copy,
    .fnt-pillar.is-flipped .fnt-pillar-copy { order: 1; }
    .fnt-pillar-phone { order: 2; }
    .fnt-sim-copy { text-align: center; }
    .fnt-sim-copy .fnt-body { margin-inline: auto; }
    .fnt-pillar-copy { text-align: center; }
    .fnt-pillar-copy .fnt-body { margin-inline: auto; }
    .fnt-diffs { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
    .fnt-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 28px 16px; }
    .fnt-hero .fnt-lead { margin-bottom: 26px; }
    .fnt-scroller-item { flex-basis: 200px; }
    .fnt-footer-inner { flex-direction: column; text-align: center; }
}

@media (prefers-reduced-motion: reduce) {
    .fnt-page.is-animated [data-reveal] { opacity: 1; transform: none; transition: none; }
    .fnt-page * { scroll-behavior: auto !important; }
}
</style>
