<template>
    <div class="fnt-phone" :class="{ 'has-glow': glow }" :style="glow ? { '--phone-glow': glow } : null">
        <div class="fnt-phone-frame">
            <span class="fnt-phone-island" aria-hidden="true"></span>
            <!-- Com conteúdo no slot, a tela é reconstruída em HTML em vez de
                 ser uma captura. É como o pilar do relógio mostra o gráfico de
                 frequência sem depender de um print que envelheceria a cada
                 mudança de layout do app. -->
            <div v-if="$slots.default" class="fnt-phone-screen fnt-phone-live">
                <slot />
            </div>
            <img
                v-else
                class="fnt-phone-screen"
                :src="src"
                :alt="alt"
                width="620"
                height="1348"
                :loading="eager ? 'eager' : 'lazy'"
                :fetchpriority="eager ? 'high' : 'auto'"
                decoding="async" />
        </div>
    </div>
</template>

<script setup>
defineProps({
    /** Obrigatórios só quando não há slot — aí a tela vem de uma captura. */
    src: { type: String, default: '' },
    alt: { type: String, default: '' },
    /** Cor do brilho atrás do aparelho. Falsy = sem brilho. */
    glow: { type: [String, Boolean], default: false },
    eager: { type: Boolean, default: false }
})
</script>

<style scoped>
.fnt-phone {
    position: relative;
    width: 100%;
    max-width: 300px;
    margin-inline: auto;
}

/* O brilho fica atrás do aparelho, não em volta: mesma leitura do app_hero_gradient. */
.fnt-phone.has-glow::before {
    content: '';
    position: absolute;
    inset: 8% -18% 12%;
    background: radial-gradient(closest-side, var(--phone-glow, #00E676) 0%, transparent 72%);
    opacity: .28;
    filter: blur(38px);
    z-index: 0;
    pointer-events: none;
}

.fnt-phone-frame {
    position: relative;
    z-index: 1;
    padding: 8px;
    border-radius: 44px;
    background: #1c1c1e;
    box-shadow:
        0 0 0 1px rgba(255, 255, 255, .10),
        0 24px 48px -12px rgba(0, 0, 0, .7);
}

.fnt-phone-island {
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 33%;
    height: 22px;
    border-radius: 999px;
    background: #000;
    z-index: 2;
}

.fnt-phone-screen {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 36px;
    background: #0E0E10;
}

/* A tela reconstruída precisa da mesma proporção da captura (620×1348), senão
   o aparelho encolhe até o tamanho do conteúdo e destoa dos outros pilares. */
.fnt-phone-live {
    aspect-ratio: 620 / 1348;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 6% 4%;
}
</style>
