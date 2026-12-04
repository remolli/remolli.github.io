<template>
    <section class="pf-section">
        <div class="pf-shell">
            <div data-reveal>
                <p class="pf-eyebrow">Habilidades</p>
                <h2 class="pf-title">A stack, e o que eu já fiz com ela</h2>
                <p class="pf-lead">
                    Sem barrinha de porcentagem. "Vue 95%" é um número que eu inventei
                    sobre mim mesmo — não diz nada a quem está contratando. Em vez disso,
                    o que cada bloco já entregou.
                </p>
            </div>

            <div class="skl-grid">
                <article
                    v-for="(group, idx) in skillGroups"
                    :key="group.title"
                    class="pf-card pf-glow skl-card"
                    data-reveal
                    :data-delay="idx + 1"
                >
                    <header class="skl-head">
                        <span class="skl-icon"><i :class="group.icon" aria-hidden="true"></i></span>
                        <h3 class="skl-title">{{ group.title }}</h3>
                    </header>

                    <p class="skl-body">{{ group.body }}</p>

                    <div class="skl-items">
                        <span v-for="item in group.items" :key="item" class="pf-chip">{{ item }}</span>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup>
import { skillGroups } from '../content/site.js'
</script>

<style scoped>
.skl-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 18px;
    margin-top: 48px;
}

.skl-card {
    display: flex;
    flex-direction: column;
}

.skl-head {
    display: flex;
    align-items: center;
    gap: 13px;
    margin-bottom: 15px;
}

.skl-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: var(--pf-accent-soft);
    color: var(--pf-accent);
    font-size: 1.1rem;
}

.skl-title {
    font-size: 1.2rem;
    font-weight: 700;
}

.skl-body {
    color: var(--pf-text-2);
    font-size: .93rem;
    line-height: 1.65;
    flex: 1;
}

.skl-items {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--pf-border);
}
</style>
