<template>
    <div class="nav-wrap">
        <div class="nav-progress" :style="{ transform: `scaleX(${progress})` }"></div>

        <nav class="nav" :class="{ 'nav--solid': progress > 0.004 || open }">
            <a class="nav-brand" href="#home" @click="open = false">
                <span class="nav-brand-dot"></span>
                <span>Evandro<strong>Remolli</strong></span>
            </a>

            <ul class="nav-links">
                <li v-for="link in navLinks" :key="link.hash">
                    <a :href="link.hash" :class="{ 'is-active': '#' + active === link.hash }">
                        {{ link.label }}
                    </a>
                </li>
            </ul>

            <button
                class="nav-burger"
                type="button"
                :aria-expanded="open"
                aria-label="Abrir o menu"
                @click="open = !open"
            >
                <i :class="open ? 'pi pi-times' : 'pi pi-bars'" aria-hidden="true"></i>
            </button>
        </nav>

        <div class="nav-sheet" :class="{ 'is-open': open }">
            <a
                v-for="link in navLinks"
                :key="link.hash"
                :href="link.hash"
                :class="{ 'is-active': '#' + active === link.hash }"
                @click="open = false"
            >
                {{ link.label }}
            </a>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { navLinks } from '../content/site.js'
import { useScrollProgress, useActiveSection } from '@/composables/useMotion.js'

const open = ref(false)
const { progress } = useScrollProgress()
const { active } = useActiveSection(navLinks.map((l) => l.hash.slice(1)))
</script>

<style scoped>
.nav-wrap {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 40;
}

/* A barra cresce no eixo X a partir da esquerda: `scaleX` é composto pela GPU,
   enquanto animar `width` relayouta a cada quadro de rolagem. */
.nav-progress {
    height: 2px;
    background: linear-gradient(90deg, var(--pf-accent-2), var(--pf-accent));
    transform-origin: 0 50%;
    transform: scaleX(0);
    will-change: transform;
}

.nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    width: var(--pf-shell);
    margin: 0 auto;
    padding: 16px 0;
    transition: padding .35s var(--pf-ease);
}

.nav-wrap:has(.nav--solid) {
    background: rgba(9, 9, 11, 0.76);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--pf-border);
}

.nav--solid { padding: 11px 0; }

.nav-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: 'Alexandria', sans-serif;
    font-size: .98rem;
    font-weight: 400;
    color: var(--pf-text);
    text-decoration: none;
    letter-spacing: -0.01em;
}

.nav-brand strong { font-weight: 800; }

.nav-brand-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--pf-accent);
    box-shadow: 0 0 0 4px var(--pf-accent-soft);
    animation: nav-pulse 2.8s ease-in-out infinite;
}

@keyframes nav-pulse {
    50% { box-shadow: 0 0 0 9px rgba(124, 92, 255, 0.05); }
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.nav-links a {
    position: relative;
    display: block;
    padding: 8px 14px;
    border-radius: 999px;
    font-size: .9rem;
    font-weight: 600;
    color: var(--pf-muted);
    text-decoration: none;
    transition: color .3s var(--pf-ease), background-color .3s var(--pf-ease);
}

.nav-links a:hover {
    color: var(--pf-text);
    background: rgba(255, 255, 255, .04);
}

.nav-links a.is-active {
    color: var(--pf-text);
    background: var(--pf-accent-soft);
}

.nav-burger {
    display: none;
    width: 42px;
    height: 42px;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    border: 1px solid var(--pf-border-strong);
    background: transparent;
    color: var(--pf-text);
    cursor: pointer;
}

.nav-sheet {
    display: none;
    flex-direction: column;
    width: var(--pf-shell);
    margin: 0 auto;
    overflow: hidden;
    max-height: 0;
    transition: max-height .4s var(--pf-ease);
}

.nav-sheet a {
    padding: 14px 4px;
    border-bottom: 1px solid var(--pf-border);
    color: var(--pf-text-2);
    font-weight: 600;
    text-decoration: none;
}

.nav-sheet a.is-active { color: var(--pf-accent-2); }

@media (max-width: 900px) {
    .nav-links { display: none; }
    .nav-burger { display: flex; }
    .nav-sheet { display: flex; }
    .nav-sheet.is-open { max-height: 420px; padding-bottom: 14px; }
}
</style>
