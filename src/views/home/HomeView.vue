<template>
    <div class="pf">
        <SiteNav />

        <main>
            <HeroView id="home" />

            <div id="servicos"><ServicesView /></div>
            <div id="projetos"><ProjectsView /></div>
            <div id="ia"><AiPracticeView /></div>
            <div id="skills"><SkillsView /></div>
            <div id="contatos"><ContactsView /></div>
        </main>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

import SiteNav from '@/views/home/components/SiteNav.vue'
import HeroView from '@/views/home/pages/HeroView.vue'
import ServicesView from '@/views/home/pages/ServicesView.vue'
import ProjectsView from '@/views/home/pages/ProjectsView.vue'
import AiPracticeView from '@/views/home/pages/AiPracticeView.vue'
import SkillsView from '@/views/home/pages/SkillsView.vue'
import ContactsView from '@/views/home/pages/ContactsView.vue'

import { useReveal } from '@/composables/useReveal.js'
import { usePointerGlow } from '@/composables/useMotion.js'

useReveal()
usePointerGlow()

/**
 * O portfólio pinta o `body` de escuro enquanto está montado, e desfaz ao
 * sair. Sem isso, a rolagem elástica do iOS mostra uma faixa branca embaixo do
 * conteúdo escuro — e a landing /foco-no-treino já usa esse mesmo padrão com a
 * classe `fnt-body`.
 */
onMounted(() => document.body.classList.add('pf-body'))
onUnmounted(() => document.body.classList.remove('pf-body'))
</script>

<style>
body.pf-body {
    background-color: #09090B;
}

/* O `scroll-margin` tira o conteúdo de baixo da navegação fixa quando a
   pessoa chega por âncora (#projetos). Sem isso o título fica escondido. */
.pf [id] {
    scroll-margin-top: 78px;
}
</style>
