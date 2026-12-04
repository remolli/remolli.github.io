<template>
    <section class="pf-section ai">
        <div class="ai-glow" aria-hidden="true"></div>

        <div class="pf-shell ai-inner">
            <div data-reveal>
                <p class="pf-eyebrow">{{ aiPractice.eyebrow }}</p>
                <h2 class="pf-title ai-title">{{ aiPractice.title }}</h2>
                <p class="pf-lead">{{ aiPractice.lead }}</p>
            </div>

            <div class="ai-grid">
                <article
                    v-for="(point, idx) in aiPractice.points"
                    :key="point.title"
                    class="ai-card"
                    data-reveal
                    :data-delay="idx + 1"
                >
                    <span class="ai-icon"><i :class="point.icon" aria-hidden="true"></i></span>
                    <div>
                        <h3 class="ai-card-title">{{ point.title }}</h3>
                        <p class="ai-card-body">{{ point.body }}</p>
                    </div>
                </article>
            </div>

            <p class="ai-note" data-reveal data-delay="5">
                <i class="pi pi-info-circle" aria-hidden="true"></i>
                Na prática isso significa escopo entregue em semanas, não meses — com
                teste automatizado cobrindo o que foi entregue.
            </p>
        </div>
    </section>
</template>

<script setup>
import { aiPractice } from '../content/site.js'
</script>

<style scoped>
.ai {
    position: relative;
    overflow: hidden;
    background: var(--pf-surface-2);
    border-top: 1px solid var(--pf-border);
    border-bottom: 1px solid var(--pf-border);
}

.ai-glow {
    position: absolute;
    top: -22vw;
    left: 50%;
    width: 72vw;
    height: 48vw;
    transform: translateX(-50%);
    background: radial-gradient(ellipse at center, rgba(124, 92, 255, .20), transparent 66%);
    filter: blur(50px);
    pointer-events: none;
}

.ai-inner { position: relative; z-index: 1; }

.ai-title { max-width: 26ch; }

.ai-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 16px;
    margin-top: 48px;
}

.ai-card {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    padding: 22px;
    border-radius: var(--pf-r-md);
    background: rgba(255, 255, 255, .022);
    border: 1px solid var(--pf-border);
    transition: border-color .4s var(--pf-ease), background-color .4s var(--pf-ease);
}

.ai-card:hover {
    border-color: var(--pf-border-strong);
    background: rgba(255, 255, 255, .042);
}

.ai-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: var(--pf-accent-soft);
    color: var(--pf-accent-2);
    font-size: 1.1rem;
}

.ai-card-title {
    font-size: 1.04rem;
    font-weight: 700;
    margin-bottom: 7px;
}

.ai-card-body {
    color: var(--pf-text-2);
    font-size: .91rem;
    line-height: 1.62;
}

.ai-note {
    display: flex;
    gap: 11px;
    align-items: flex-start;
    margin-top: 32px;
    padding: 17px 20px;
    border-radius: var(--pf-r-md);
    border: 1px dashed var(--pf-border-strong);
    color: var(--pf-muted);
    font-size: .9rem;
    line-height: 1.6;
}

.ai-note i { margin-top: 3px; color: var(--pf-accent-2); }
</style>
