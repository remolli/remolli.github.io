<template>
    <section id="planos" class="fnt-plans">
        <div class="fnt-plans-wrap">
            <h2 class="fnt-plans-h2" data-reveal>{{ plans.title }}</h2>
            <p class="fnt-plans-sub" data-reveal>{{ plans.subtitle }}</p>

            <div class="fnt-plans-grid">
                <article class="fnt-plan" data-reveal>
                    <header>
                        <h3>{{ plans.free.name }}</h3>
                        <p class="fnt-plan-price"><strong>{{ plans.free.price }}</strong> {{ plans.free.period }}</p>
                    </header>
                    <ul>
                        <li v-for="i in plans.free.items" :key="i">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>
                            <span>{{ i }}</span>
                        </li>
                    </ul>
                    <p class="fnt-plan-foot">{{ plans.free.note }}</p>
                </article>

                <article class="fnt-plan is-pro" data-reveal>
                    <header>
                        <h3>{{ plans.pro.name }}</h3>
                        <p class="fnt-plan-tag">{{ plans.pro.tagline }}</p>
                    </header>
                    <ul>
                        <li v-for="i in plans.pro.items" :key="i.title">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>
                            <span><b>{{ i.title }}</b> {{ i.text }}</span>
                        </li>
                    </ul>

                    <div class="fnt-prices">
                        <div v-for="p in plans.pro.prices" :key="p.name" class="fnt-price" :class="{ 'is-best': p.best }">
                            <small v-if="p.best" class="fnt-price-badge">{{ p.best }}</small>
                            <span class="fnt-price-name">{{ p.name }}</span>
                            <strong>{{ p.value }}<em>{{ p.per }}</em></strong>
                            <span class="fnt-price-note">{{ p.note }}</span>
                        </div>
                    </div>
                </article>
            </div>

            <div class="fnt-plans-cta" data-reveal>
                <StoreButtons location="planos" center />
                <p>{{ plans.legal }}</p>
            </div>
        </div>
    </section>
</template>

<script setup>
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'

/**
 * Grátis e PRO lado a lado. O grátis vem primeiro e com a lista maior de
 * propósito: a página existe para a pessoa baixar, e quem decide assinar faz
 * isso dentro do app, onde cada benefício tem um exemplo.
 *
 * Os preços ficam em content/landing.js e precisam bater com os das lojas.
 */
defineProps({
    plans: { type: Object, required: true }
})
</script>

<style scoped>
.fnt-plans {
    padding: clamp(56px, 7.5vw, 96px) 0;
    border-top: 1px solid var(--fnt-border);
    background:
        radial-gradient(50% 60% at 85% 30%, rgba(139, 92, 246, .13), transparent 70%),
        var(--fnt-bg);
}
.fnt-plans-wrap {
    width: 100%;
    max-width: 1080px;
    margin-inline: auto;
    padding-inline: 20px;
}
.fnt-plans-h2 {
    text-align: center;
    font-size: clamp(1.65rem, 3.6vw, 2.5rem);
    line-height: 1.14;
    text-wrap: balance;
}
.fnt-plans-sub {
    margin: 12px auto 36px;
    max-width: 52ch;
    text-align: center;
    font-size: 1.02rem;
    line-height: 1.6;
    color: var(--fnt-muted);
}
.fnt-plans-grid {
    display: grid;
    grid-template-columns: .85fr 1.15fr;
    gap: 20px;
    align-items: stretch;
}
.fnt-plan {
    display: flex;
    flex-direction: column;
    padding: clamp(22px, 3vw, 32px);
    border-radius: var(--fnt-r-xl);
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface);
}
.fnt-plan.is-pro {
    border-color: rgba(139, 92, 246, .55);
    background: linear-gradient(150deg, rgba(139, 92, 246, .20), var(--fnt-surface) 46%);
    box-shadow: 0 24px 60px -30px rgba(139, 92, 246, .75);
}
.fnt-plan h3 { font-size: 1.35rem; }
.fnt-plan-price,
.fnt-plan-tag {
    margin: 6px 0 18px;
    font-size: .96rem;
    color: var(--fnt-muted);
}
.fnt-plan-price strong {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1.5rem;
    color: var(--fnt-accent);
}
.fnt-plan ul {
    display: grid;
    gap: 10px;
    align-content: start;
    margin: 0;
    padding: 0;
    list-style: none;
}
.fnt-plan li {
    display: flex;
    gap: 10px;
    font-size: .95rem;
    line-height: 1.45;
}
.fnt-plan li svg {
    flex: none;
    width: 16px;
    height: 16px;
    margin-top: 3px;
    color: var(--fnt-accent);
}
.fnt-plan.is-pro li svg { color: #A78BFA; }
.fnt-plan.is-pro li span { color: var(--fnt-muted); }
.fnt-plan li b { color: var(--fnt-text); }
/* "Sem anúncios" é o motivo nº 1 de quem assina: lê-se antes do resto. */
.fnt-plan.is-pro li:first-child { font-size: 1.08rem; }
.fnt-plan-foot {
    margin: auto 0 0;
    padding-top: 18px;
    font-size: .86rem;
    line-height: 1.5;
    color: var(--fnt-muted);
}

.fnt-prices {
    display: grid;
    grid-template-columns: 1.25fr 1fr 1fr;
    gap: 10px;
    margin-top: auto;
    padding-top: 30px;
}
.fnt-price {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 16px 12px 14px;
    border-radius: var(--fnt-r-md);
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface-low);
    text-align: center;
}
.fnt-price.is-best {
    border-color: var(--fnt-accent);
    background: rgba(0, 230, 118, .08);
}
.fnt-price-badge {
    position: absolute;
    top: -11px;
    left: 50%;
    transform: translateX(-50%);
    padding: 3px 11px;
    border-radius: 999px;
    background: var(--fnt-accent);
    color: var(--fnt-on-accent);
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: .7rem;
    white-space: nowrap;
}
.fnt-price-name { font-size: .84rem; font-weight: 700; }
.fnt-price strong {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: 1.28rem;
    letter-spacing: -.4px;
    white-space: nowrap;
}
.fnt-price em {
    font-style: normal;
    font-weight: 600;
    font-size: .8rem;
    color: var(--fnt-muted);
}
.fnt-price-note { font-size: .78rem; line-height: 1.4; color: var(--fnt-muted); }

.fnt-plans-cta { margin-top: 32px; }
.fnt-plans-cta p {
    max-width: 76ch;
    margin: 18px auto 0;
    text-align: center;
    font-size: .8rem;
    line-height: 1.55;
    color: var(--fnt-muted);
}

@media (max-width: 900px) {
    .fnt-plans-grid { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
    .fnt-prices { grid-template-columns: 1fr 1fr; }
    .fnt-price.is-best { grid-column: 1 / -1; }
}
</style>
