import { onMounted, onUnmounted, ref } from 'vue'

const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Escreve a posição do cursor como variável CSS no elemento sob ele, para o
 * brilho de `.pf-glow` seguir o mouse.
 *
 * Por que em CSS e não com um elemento que se move: variável CSS + radial
 * gradient é composto pela GPU e não dispara layout. Mover um div a cada
 * `mousemove` em uma grade de cards faz a página engasgar.
 *
 * O listener fica no documento, não um por card: com `closest` a conta é a
 * mesma e não há dezenas de listeners para limpar.
 */
export function usePointerGlow(selector = '.pf-glow') {
    let frame = null

    function onMove(event) {
        if (frame) return
        frame = requestAnimationFrame(() => {
            frame = null
            const card = event.target.closest ? event.target.closest(selector) : null
            if (!card) return
            const box = card.getBoundingClientRect()
            card.style.setProperty('--pf-mx', `${event.clientX - box.left}px`)
            card.style.setProperty('--pf-my', `${event.clientY - box.top}px`)
        })
    }

    onMounted(() => {
        if (prefersReduced()) return
        window.addEventListener('mousemove', onMove, { passive: true })
    })

    onUnmounted(() => {
        window.removeEventListener('mousemove', onMove)
        if (frame) cancelAnimationFrame(frame)
    })
}

/** Quanto da página já foi rolada, de 0 a 1 — alimenta a barra do topo. */
export function useScrollProgress() {
    const progress = ref(0)
    let frame = null

    function onScroll() {
        if (frame) return
        frame = requestAnimationFrame(() => {
            frame = null
            const scrollable = document.documentElement.scrollHeight - window.innerHeight
            progress.value = scrollable <= 0 ? 0 : Math.min(1, window.scrollY / scrollable)
        })
    }

    onMounted(() => {
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
    })

    onUnmounted(() => {
        window.removeEventListener('scroll', onScroll)
        if (frame) cancelAnimationFrame(frame)
    })

    return { progress }
}

/**
 * Qual seção está na tela, para o menu marcar onde a pessoa está.
 *
 * `rootMargin` corta 45% de cima e 50% de baixo: isso faz a seção só contar
 * como ativa quando ela cruza a faixa central da tela. Sem isso, duas seções
 * ficam "ativas" ao mesmo tempo durante a rolagem e o menu pisca.
 */
export function useActiveSection(ids) {
    const active = ref(ids[0])
    let observer = null

    onMounted(() => {
        if (!('IntersectionObserver' in window)) return

        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) active.value = entry.target.id
                })
            },
            { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
        )

        ids.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })
    })

    onUnmounted(() => {
        if (observer) observer.disconnect()
    })

    return { active }
}

/**
 * Digita um texto caractere por caractere, apaga e passa para o próximo.
 *
 * Com `prefers-reduced-motion` mostra a primeira frase parada: a animação é
 * decorativa e texto que se reescreve sozinho é desconfortável para quem pediu
 * menos movimento.
 */
export function useTypewriter(phrases, { typeMs = 55, eraseMs = 28, holdMs = 1500 } = {}) {
    const text = ref('')
    const done = ref(false)
    let timer = null

    onMounted(() => {
        if (prefersReduced() || phrases.length === 0) {
            text.value = phrases[0] || ''
            done.value = true
            return
        }

        let index = 0
        let chars = 0
        let erasing = false

        function tick() {
            const current = phrases[index]

            if (!erasing) {
                chars++
                text.value = current.slice(0, chars)
                if (chars === current.length) {
                    erasing = true
                    timer = setTimeout(tick, holdMs)
                    return
                }
                timer = setTimeout(tick, typeMs)
                return
            }

            chars--
            text.value = current.slice(0, chars)
            if (chars === 0) {
                erasing = false
                index = (index + 1) % phrases.length
            }
            timer = setTimeout(tick, eraseMs)
        }

        timer = setTimeout(tick, 600)
    })

    onUnmounted(() => {
        if (timer) clearTimeout(timer)
    })

    return { text, done }
}
