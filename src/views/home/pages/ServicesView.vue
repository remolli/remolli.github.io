<template>
    <section class="pf-section">
        <div class="pf-shell">
            <div class="svc-head">
                <div data-reveal>
                    <p class="pf-eyebrow">O que eu faço</p>
                    <h2 class="pf-title">Produto que vai ao ar,<br />não protótipo bonito</h2>
                </div>
                <p class="pf-lead" data-reveal data-delay="1">
                    A parte difícil raramente é escrever a tela. É a migração que não pode
                    perder dado, a revisão da loja que reprova por detalhe, o pagamento que
                    precisa funcionar na primeira tentativa. É aí que eu entro.
                </p>
            </div>

            <div class="svc-grid">
                <article
                    v-for="(item, idx) in services"
                    :key="item.title"
                    class="pf-card pf-glow svc-card"
                    data-reveal
                    :data-delay="idx + 1"
                >
                    <span class="svc-icon"><i :class="item.icon" aria-hidden="true"></i></span>
                    <h3 class="svc-title">{{ item.title }}</h3>
                    <p class="svc-body">{{ item.body }}</p>
                    <p class="svc-edge">{{ item.edge }}</p>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup>
import { services } from '../content/site.js'
</script>

<style scoped>
.svc-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 28px 56px;
    align-items: end;
    margin-bottom: 52px;
}

.svc-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 258px), 1fr));
    gap: 18px;
}

.svc-card {
    display: flex;
    flex-direction: column;
    gap: 13px;
}

.svc-icon {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 13px;
    background: var(--pf-accent-soft);
    color: var(--pf-accent);
    font-size: 1.2rem;
    margin-bottom: 4px;
}

.svc-title {
    font-size: 1.14rem;
    font-weight: 700;
}

.svc-body {
    color: var(--pf-text-2);
    font-size: .94rem;
    line-height: 1.65;
    flex: 1;
}

.svc-edge {
    padding-left: 13px;
    border-left: 2px solid var(--pf-accent-2);
    color: var(--pf-muted);
    font-size: .86rem;
    line-height: 1.55;
}

@media (max-width: 860px) {
    .svc-head { grid-template-columns: minmax(0, 1fr); }
}
</style>
