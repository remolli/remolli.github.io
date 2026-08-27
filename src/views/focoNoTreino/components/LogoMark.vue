<template>
    <!-- Marca do app: braço flexionado segurando um halter.
         Cópia fiel de workout-app/assets/brand/logo_mark.svg, inline para poder
         herdar a cor de acento via currentColor. -->
    <svg class="fnt-logo" viewBox="40 118 432 268" :width="size" role="img" :aria-label="label" fill="currentColor">
        <g transform="translate(256,256) scale(1.05) translate(-286,-252)">
            <rect x="170" y="181" width="232" height="38" rx="19"/>
            <rect x="124" y="135" width="46" height="130" rx="16"/>
            <rect x="90" y="157" width="34" height="86" rx="13"/>
            <rect x="402" y="135" width="46" height="130" rx="16"/>
            <rect x="448" y="157" width="34" height="86" rx="13"/>
            <g transform="translate(286,200) scale(0.9) translate(-286,-200)">
                <path d="M316 214 C322 254, 328 300, 324 338 C320 368, 298 384, 268 386 C230 388, 180 386, 148 380 C120 374, 106 358, 108 334 C110 304, 130 276, 160 260 C190 244, 224 250, 242 274 C250 286, 254 294, 256 302 L256 214 Z"/>
                <circle cx="286" cy="198" r="56"/>
            </g>
        </g>
    </svg>
</template>

<script setup>
defineProps({
    size: { type: [Number, String], default: 40 },
    label: { type: String, default: 'Foco no Treino' }
})
</script>

<style scoped>
.fnt-logo {
    display: block;
    height: auto;
}
</style>
