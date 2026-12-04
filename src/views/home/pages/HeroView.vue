<template>
    <header class="hero">
        <div class="pf-aurora" aria-hidden="true">
            <span></span><span></span><span></span>
        </div>
        <div class="pf-grid-overlay" aria-hidden="true"></div>

        <div class="pf-shell hero-inner">
            <div class="hero-copy">
                <p class="hero-badge" data-reveal>
                    <span class="hero-badge-pip"></span>
                    Disponível para novos projetos
                </p>

                <h1 class="hero-name" data-reveal data-delay="1">
                    Evandro <span class="pf-gradient-text">Remolli</span>
                </h1>

                <p class="hero-role" data-reveal data-delay="2">
                    Desenvolvedor full-stack que entrega
                    <span class="hero-type">{{ typed }}<i class="hero-caret" aria-hidden="true"></i></span>
                </p>

                <p class="pf-lead hero-lead" data-reveal data-delay="3">
                    Eu assumo o produto inteiro: o aplicativo, a API, o painel, o banco,
                    o pagamento e a publicação nas lojas. Um responsável só, do primeiro
                    rascunho ao app instalado no celular de quem usa.
                </p>

                <div class="hero-actions" data-reveal data-delay="4">
                    <button class="pf-btn pf-btn--primary" type="button" @click="openCalendly">
                        <i class="pi pi-calendar" aria-hidden="true"></i>
                        Agende uma conversa
                    </button>
                    <a class="pf-btn pf-btn--ghost" href="#projetos">
                        Ver os projetos
                        <i class="pi pi-arrow-down" aria-hidden="true"></i>
                    </a>
                    <a
                        v-for="item in social"
                        :key="item.label"
                        class="pf-btn pf-btn--icon"
                        :href="item.href"
                        :title="item.label"
                        :aria-label="item.label"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i :class="item.icon" aria-hidden="true"></i>
                    </a>
                </div>

                <dl class="hero-stats" data-reveal data-delay="5">
                    <div v-for="stat in stats" :key="stat.label">
                        <dt><span :data-count="stat.value">0</span>{{ stat.suffix || '' }}</dt>
                        <dd>{{ stat.label }}</dd>
                    </div>
                </dl>
            </div>

            <div class="hero-aside" data-reveal data-delay="3">
                <div class="hero-avatar-ring">
                    <img src="@/assets/piscadinha.webp" alt="Ilustração do Evandro" />
                </div>

                <div class="hero-terminal">
                    <div class="hero-terminal-bar">
                        <span></span><span></span><span></span>
                    </div>
                    <code>
                        <span class="t-dim">~/projects</span> <span class="t-accent">$</span> flutter build appbundle<br />
                        <span class="t-ok">✓</span> Built app-release.aab<br />
                        <span class="t-dim">~/projects</span> <span class="t-accent">$</span> flutter test<br />
                        <span class="t-ok">✓</span> All tests passed!
                    </code>
                </div>
            </div>
        </div>

        <a class="hero-scroll" href="#servicos" aria-label="Rolar para a próxima seção">
            <span></span>
        </a>
    </header>
</template>

<script setup>
import { social } from '../content/site.js'
import { useTypewriter } from '@/composables/useMotion.js'

const stats = [
    { value: 2, label: 'lojas com app publicado' },
    { value: 1051, label: 'testes automatizados no app' },
    { value: 5, label: 'stacks rodando em produção' },
]

const { text: typed } = useTypewriter([
    'aplicativo nas lojas',
    'API que outro dev entende',
    'painel que a equipe usa',
    'o produto inteiro',
])

/** O widget do Calendly é carregado por script no index.html. */
function openCalendly() {
    if (window.Calendly) {
        window.Calendly.initPopupWidget({
            url: 'https://calendly.com/remolli?hide_landing_page_details=1&hide_gdpr_banner=1',
        })
        return
    }
    window.open('https://calendly.com/remolli', '_blank', 'noopener,noreferrer')
}
</script>

<style scoped>
.hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 120px 0 90px;
    overflow: hidden;
}

.hero-inner {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    gap: clamp(32px, 5vw, 70px);
    align-items: center;
}

.hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 7px 15px 7px 11px;
    border-radius: 999px;
    border: 1px solid var(--pf-border-strong);
    background: rgba(255, 255, 255, .03);
    color: var(--pf-text-2);
    font-size: .82rem;
    font-weight: 600;
}

.hero-badge-pip {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #34D399;
    box-shadow: 0 0 10px #34D399;
}

/* O mínimo é 2.2rem, não 2.9: a `clamp` trava no mínimo em tela estreita, e
   "Evandro" a 46px já encosta nas bordas de um celular de 360px. */
.hero-name {
    font-size: clamp(2.2rem, 8.5vw, 5.4rem);
    font-weight: 800;
    line-height: 1.04;
    margin: 22px 0 0;
    overflow-wrap: break-word;
}

.hero-role {
    font-family: 'Alexandria', sans-serif;
    font-size: clamp(1.05rem, 2.3vw, 1.5rem);
    font-weight: 400;
    color: var(--pf-text-2);
    margin-top: 14px;
    min-height: 1.9em;
}

.hero-type {
    color: var(--pf-accent-2);
    font-weight: 600;
}

.hero-caret {
    display: inline-block;
    width: 2px;
    height: 1.05em;
    margin-left: 3px;
    vertical-align: -0.16em;
    background: var(--pf-accent-2);
    animation: hero-blink 1.05s steps(2, start) infinite;
}

@keyframes hero-blink { 50% { opacity: 0; } }

.hero-lead { margin-top: 20px; }

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 11px;
    margin-top: 32px;
}

.hero-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 40px;
    margin: 48px 0 0;
    padding-top: 28px;
    border-top: 1px solid var(--pf-border);
}

.hero-stats dt {
    font-family: 'Alexandria', sans-serif;
    font-size: clamp(1.6rem, 3.4vw, 2.2rem);
    font-weight: 800;
    color: var(--pf-text);
    line-height: 1;
}

.hero-stats dd {
    margin: 7px 0 0;
    font-size: .84rem;
    color: var(--pf-muted);
    max-width: 17ch;
}

/* ---------- Coluna da direita ---------- */

.hero-aside {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 26px;
}

.hero-avatar-ring {
    position: relative;
    width: clamp(170px, 20vw, 230px);
    aspect-ratio: 1;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: radial-gradient(circle at 50% 30%, rgba(124, 92, 255, .22), transparent 68%);
    animation: hero-float 7.5s ease-in-out infinite;
}

.hero-avatar-ring::after {
    content: '';
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 1px dashed var(--pf-border-strong);
    animation: hero-spin 26s linear infinite;
}

.hero-avatar-ring img {
    width: 84%;
    height: 84%;
    object-fit: contain;
}

@keyframes hero-float {
    50% { transform: translateY(-13px); }
}

@keyframes hero-spin {
    to { transform: rotate(360deg); }
}

.hero-terminal {
    width: 100%;
    max-width: 330px;
    border-radius: var(--pf-r-md);
    border: 1px solid var(--pf-border);
    background: #0C0C0F;
    overflow: hidden;
}

.hero-terminal-bar {
    display: flex;
    gap: 6px;
    padding: 10px 12px;
    border-bottom: 1px solid var(--pf-border);
    background: rgba(255, 255, 255, .02);
}

.hero-terminal-bar span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--pf-border-strong);
}

.hero-terminal code {
    display: block;
    padding: 14px 15px;
    font-family: 'SFMono-Regular', Menlo, Consolas, monospace;
    font-size: .74rem;
    line-height: 1.95;
    color: var(--pf-text-2);
}

.t-dim { color: var(--pf-muted); }
.t-accent { color: var(--pf-accent); }
.t-ok { color: #34D399; }

/* ---------- Indicador de rolagem ---------- */

.hero-scroll {
    position: relative;
    z-index: 1;
    align-self: center;
    width: 24px;
    height: 40px;
    margin-top: 54px;
    border-radius: 999px;
    border: 1px solid var(--pf-border-strong);
    display: grid;
    place-items: start center;
    padding-top: 7px;
}

.hero-scroll span {
    width: 3px;
    height: 8px;
    border-radius: 999px;
    background: var(--pf-accent-2);
    animation: hero-scroll 1.9s var(--pf-ease) infinite;
}

@keyframes hero-scroll {
    0% { opacity: 0; transform: translateY(0); }
    35% { opacity: 1; }
    100% { opacity: 0; transform: translateY(16px); }
}

@media (max-width: 900px) {
    .hero { min-height: auto; padding: 104px 0 72px; }
    .hero-inner { grid-template-columns: minmax(0, 1fr); }
    .hero-aside { order: -1; align-items: flex-start; }
    .hero-avatar-ring { width: 128px; }
    .hero-terminal { display: none; }
    .hero-scroll { display: none; }
    .hero-stats { gap: 18px 28px; margin-top: 36px; }
    .hero-actions > .pf-btn:not(.pf-btn--icon) { flex: 1 1 100%; }
}
</style>
