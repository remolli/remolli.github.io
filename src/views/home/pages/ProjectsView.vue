<template>
    <section class="pf-section">
        <div class="pf-shell">
            <div data-reveal>
                <p class="pf-eyebrow">Projetos</p>
                <h2 class="pf-title">Coisas que existem de verdade</h2>
                <p class="pf-lead">
                    Cada item aqui está no ar, foi publicado ou roda em produção. Nada de
                    "em breve" — se não existe, não entra.
                </p>
            </div>

            <article
                v-if="featured"
                class="pf-card pf-glow prj-featured"
                :style="{ '--prj-accent': featured.accent }"
                data-reveal
                data-delay="1"
            >
                <div class="prj-featured-copy">
                    <p class="prj-kind prj-kind--accent">
                        <i class="pi pi-verified" aria-hidden="true"></i>
                        {{ featured.kind }}
                    </p>
                    <h3 class="prj-featured-title">{{ featured.title }}</h3>
                    <p class="prj-summary">{{ featured.summary }}</p>

                    <ul class="prj-highlights">
                        <li v-for="line in featured.highlights" :key="line">
                            <i class="pi pi-check" aria-hidden="true"></i>{{ line }}
                        </li>
                    </ul>

                    <div class="prj-stack">
                        <span v-for="tech in featured.stack" :key="tech" class="pf-chip">{{ tech }}</span>
                    </div>

                    <div class="prj-links">
                        <router-link
                            v-for="link in featured.links.filter((l) => l.internal)"
                            :key="link.href"
                            class="pf-btn pf-btn--primary"
                            :to="link.href"
                        >
                            {{ link.label }}
                            <i class="pi pi-arrow-up-right" aria-hidden="true"></i>
                        </router-link>
                    </div>
                </div>

                <div class="prj-shots" aria-hidden="true">
                    <img
                        v-for="(shot, idx) in shots"
                        :key="shot"
                        :src="shot"
                        :alt="''"
                        :class="'prj-shot prj-shot--' + idx"
                    />
                </div>
            </article>

            <div class="prj-grid">
                <article
                    v-for="(project, idx) in rest"
                    :key="project.title"
                    class="pf-card pf-glow prj-card"
                    :style="{ '--prj-accent': project.accent }"
                    data-reveal
                    :data-delay="idx + 1"
                >
                    <p class="prj-kind">{{ project.kind }}</p>
                    <h3 class="prj-title">{{ project.title }}</h3>
                    <p class="prj-summary">{{ project.summary }}</p>

                    <ul class="prj-highlights prj-highlights--tight">
                        <li v-for="line in project.highlights" :key="line">
                            <i class="pi pi-check" aria-hidden="true"></i>{{ line }}
                        </li>
                    </ul>

                    <div class="prj-stack">
                        <span v-for="tech in project.stack" :key="tech" class="pf-chip">{{ tech }}</span>
                    </div>

                    <a
                        v-for="link in project.links"
                        :key="link.href"
                        class="prj-link"
                        :href="link.href"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i class="pi pi-external-link" aria-hidden="true"></i>{{ link.label }}
                    </a>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue'
import { projects } from '../content/site.js'

const featured = computed(() => projects.find((p) => p.featured))
const rest = computed(() => projects.filter((p) => !p.featured))

/* As telas vivem em src/assets/foco-no-treino/, usadas também pela landing. */
const shots = [
    require('@/assets/foco-no-treino/home.webp'),
    require('@/assets/foco-no-treino/treino-execucao.webp'),
    require('@/assets/foco-no-treino/progresso-evolucao.webp'),
]
</script>

<style scoped>
.prj-kind {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: .76rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--pf-muted);
    margin-bottom: 10px;
}

.prj-kind--accent { color: var(--prj-accent, var(--pf-accent-2)); }

.prj-summary {
    color: var(--pf-text-2);
    font-size: .95rem;
    line-height: 1.65;
    margin-top: 12px;
}

.prj-highlights {
    list-style: none;
    margin: 18px 0 0;
    padding: 0;
    display: grid;
    gap: 9px;
}

.prj-highlights li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: .89rem;
    line-height: 1.5;
    color: var(--pf-text-2);
}

.prj-highlights i {
    flex: none;
    margin-top: 3px;
    font-size: .72rem;
    color: var(--prj-accent, var(--pf-accent));
}

.prj-highlights--tight li { font-size: .86rem; }

.prj-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 20px;
}

/* ---------- Destaque ---------- */

.prj-featured {
    margin-top: 44px;
    padding: clamp(26px, 3.4vw, 42px);
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);
    gap: clamp(28px, 4vw, 54px);
    align-items: center;
    overflow: hidden;
}

/* A faixa de cor do projeto na borda de cima — identifica o app sem pintar
   o card inteiro de verde. */
.prj-featured::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    border-radius: var(--pf-r-lg) var(--pf-r-lg) 0 0;
    background: linear-gradient(90deg, var(--prj-accent), transparent 72%);
}

.prj-featured-title {
    font-size: clamp(1.8rem, 3.6vw, 2.5rem);
    font-weight: 800;
}

.prj-links { margin-top: 24px; }

.prj-shots {
    position: relative;
    height: clamp(300px, 36vw, 410px);
}

.prj-shot {
    position: absolute;
    width: 54%;
    border-radius: 18px;
    border: 1px solid var(--pf-border-strong);
    background: #0C0C0F;
    transition: transform .55s var(--pf-ease);
}

.prj-shot--0 { left: 0; top: 10%; z-index: 3; transform: rotate(-5deg); }
.prj-shot--1 { left: 24%; top: 0; z-index: 2; transform: rotate(2deg); }
.prj-shot--2 { right: 0; top: 14%; z-index: 1; transform: rotate(7deg); }

.prj-featured:hover .prj-shot--0 { transform: rotate(-8deg) translate(-7px, -9px); }
.prj-featured:hover .prj-shot--1 { transform: rotate(0deg) translateY(-15px); }
.prj-featured:hover .prj-shot--2 { transform: rotate(10deg) translate(7px, -9px); }

/* ---------- Grade ---------- */

.prj-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 18px;
    margin-top: 18px;
}

/* A borda de cima na cor do projeto pede canto reto ali: arredondado com uma
   borda de um lado só deixa o encontro torto. */
.prj-card {
    display: flex;
    flex-direction: column;
    border-top: 2px solid var(--prj-accent);
    border-radius: 0 0 var(--pf-r-lg) var(--pf-r-lg);
}

.prj-card .prj-stack { margin-top: auto; padding-top: 20px; }

.prj-title {
    font-size: 1.3rem;
    font-weight: 700;
}

.prj-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
    color: var(--pf-accent-2);
    font-size: .86rem;
    font-weight: 600;
    text-decoration: none;
    word-break: break-all;
}

.prj-link:hover { text-decoration: underline; }

@media (max-width: 900px) {
    .prj-featured { grid-template-columns: minmax(0, 1fr); }
    .prj-shots { height: 290px; order: -1; }
}
</style>
