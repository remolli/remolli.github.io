<template>
    <div class="fnt-stores" :class="{ 'is-large': large, 'is-center': center }">
        <a
            class="fnt-store"
            :href="STORES.appStore"
            target="_blank"
            rel="noopener noreferrer"
            @click="onClick('app_store')">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M16.36 12.72c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.42-.14-2.76.83-3.48.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.89-3.75 2.26-1.6 2.77-.41 6.88 1.15 9.13.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.39 0 1.78.74 2.99.72 1.23-.02 2.02-1.12 2.78-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.64zM14.09 5.9c.63-.77 1.06-1.83.94-2.9-.91.04-2.01.61-2.66 1.37-.59.68-1.1 1.76-.96 2.8 1.01.08 2.05-.52 2.68-1.27z"/>
            </svg>
            <span class="fnt-store-txt">
                <small>Baixar na</small>
                <strong>App Store</strong>
            </span>
        </a>

        <a
            class="fnt-store"
            :href="STORES.googlePlay"
            target="_blank"
            rel="noopener noreferrer"
            @click="onClick('google_play')">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#00E676" d="M3.6 2.3c-.27.28-.42.72-.42 1.28v16.84c0 .56.15 1 .42 1.28l.06.05 9.44-9.44v-.22L3.66 2.65l-.06-.05z"/>
                <path fill="#FFC94D" d="M16.25 15.5l-3.15-3.15v-.22l3.15-3.15.07.04 3.73 2.12c1.06.6 1.06 1.59 0 2.2l-3.73 2.12-.07.04z"/>
                <path fill="#FF5C8A" d="M16.32 15.46l-3.22-3.22-9.5 9.5c.35.37.93.42 1.58.05l11.14-6.33z"/>
                <path fill="#3B82F6" d="M16.32 8.98L5.18 2.65c-.65-.37-1.23-.32-1.58.05l9.5 9.5 3.22-3.22z"/>
            </svg>
            <span class="fnt-store-txt">
                <small>Disponível no</small>
                <strong>Google Play</strong>
            </span>
        </a>
    </div>
</template>

<script setup>
import { STORES } from '@/views/focoNoTreino/content/landing.js'
import { track, trackMetaLead } from '@/views/focoNoTreino/composables/useReveal.js'

const props = defineProps({
    /** Onde na página o botão está — vira dimensão do evento no GA4. */
    location: { type: String, required: true },
    large: { type: Boolean, default: false },
    center: { type: Boolean, default: false }
})

function onClick(store) {
    track('store_click', { store, location: props.location, page: 'foco-no-treino' })
    trackMetaLead({
        content_name: store,
        content_category: 'foco-no-treino',
        location: props.location
    })
}
</script>

<style scoped>
.fnt-stores {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}
.fnt-stores.is-center {
    justify-content: center;
}

.fnt-store {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 12px 22px 12px 18px;
    border-radius: var(--fnt-r-md);
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface);
    color: var(--fnt-text);
    text-decoration: none;
    transition: transform .18s ease, border-color .18s ease, background .18s ease;
}
.fnt-store:hover {
    background: var(--fnt-surface-high);
    border-color: rgba(0, 230, 118, .45);
    color: var(--fnt-text);
    transform: translateY(-2px);
}
.fnt-store:active {
    transform: translateY(0);
}

.fnt-store svg {
    width: 26px;
    height: 26px;
    flex: none;
}

.fnt-store-txt {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
    text-align: left;
}
.fnt-store-txt small {
    font-size: .72rem;
    color: var(--fnt-muted);
}
.fnt-store-txt strong {
    font-family: 'Alexandria', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -.2px;
}

.fnt-stores.is-large .fnt-store {
    padding: 15px 28px 15px 22px;
}
.fnt-stores.is-large .fnt-store svg {
    width: 30px;
    height: 30px;
}
.fnt-stores.is-large .fnt-store-txt strong {
    font-size: 1.12rem;
}

/* Abaixo disso os dois não cabem lado a lado; empilhados precisam ter a mesma
   largura, senão quebram em duas linhas de tamanhos diferentes. */
@media (max-width: 560px) {
    .fnt-stores .fnt-store {
        flex: 1 1 100%;
        justify-content: center;
    }
}
</style>
