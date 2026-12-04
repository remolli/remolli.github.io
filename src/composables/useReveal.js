import { onMounted, onUnmounted } from 'vue'

const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Um IntersectionObserver só para a página: `[data-reveal]` ganha
 * `.is-visible` ao entrar na tela, `[data-count]` conta de 0 até o valor.
 *
 * Existe separado do `views/focoNoTreino/composables/useReveal.js` de
 * propósito: aquele carrega os eventos de GA4 da landing paga, e o portfólio
 * não deve disparar métrica de campanha. Se um dia os dois convergirem, o
 * lugar do arquivo comum é aqui.
 *
 * `rootMargin` inferior pequeno e fixo: porcentagem grande faz os últimos
 * blocos da página nunca cruzarem o observer e ficarem invisíveis para sempre.
 */
export function useReveal() {
    let observer = null

    function countUp(el) {
        const target = Number(el.dataset.count)
        if (!Number.isFinite(target)) return
        if (prefersReduced() || target === 0) {
            el.textContent = String(target)
            return
        }

        const duration = 1200
        const start = performance.now()

        function step(now) {
            const t = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - t, 3)
            el.textContent = String(Math.round(target * eased))
            if (t < 1) requestAnimationFrame(step)
        }

        requestAnimationFrame(step)
    }

    onMounted(() => {
        const nodes = document.querySelectorAll('[data-reveal], [data-count]')

        if (!('IntersectionObserver' in window)) {
            nodes.forEach((el) => {
                el.classList.add('is-visible')
                if (el.dataset.count !== undefined) el.textContent = el.dataset.count
            })
            return
        }

        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return
                    const el = entry.target
                    el.classList.add('is-visible')
                    if (el.dataset.count !== undefined) countUp(el)
                    observer.unobserve(el)
                })
            },
            { rootMargin: '0px 0px -40px 0px', threshold: 0 }
        )

        nodes.forEach((el) => observer.observe(el))
    })

    onUnmounted(() => {
        if (observer) observer.disconnect()
    })
}
