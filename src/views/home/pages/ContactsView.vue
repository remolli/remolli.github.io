<template>
    <section class="pf-section ctc">
        <div class="pf-shell">
            <div class="ctc-grid">
                <div class="ctc-copy" data-reveal>
                    <p class="pf-eyebrow">Contato</p>
                    <h2 class="pf-title">Tem uma ideia parada<br />esperando alguém construir?</h2>
                    <p class="pf-lead">
                        Me conte o que você precisa. Se eu não for a pessoa certa para o seu
                        caso, eu digo isso na primeira conversa — é mais barato para nós dois
                        do que descobrir no meio do projeto.
                    </p>

                    <button class="pf-btn pf-btn--primary ctc-cta" type="button" @click="openCalendly">
                        <i class="pi pi-calendar" aria-hidden="true"></i>
                        Agende uma conversa de 30 min
                    </button>

                    <ul class="ctc-list">
                        <li v-for="item in social" :key="item.label">
                            <a :href="item.href" target="_blank" rel="noopener noreferrer">
                                <span class="ctc-list-icon"><i :class="item.icon" aria-hidden="true"></i></span>
                                <span class="ctc-list-text">
                                    <strong>{{ item.label }}</strong>
                                    <small>{{ item.href.replace(/^(mailto:|https:\/\/)/, '') }}</small>
                                </span>
                                <i class="pi pi-arrow-up-right ctc-list-arrow" aria-hidden="true"></i>
                            </a>
                        </li>
                    </ul>
                </div>

                <div class="pf-card ctc-form" data-reveal data-delay="2">
                    <h3 class="ctc-form-title">Ou escreva por aqui</h3>
                    <EmailForm />
                </div>
            </div>

            <footer class="ctc-footer">
                <span>© {{ year }} Evandro Remolli</span>
                <span>Feito com Vue — e com bastante teste automatizado</span>
            </footer>
        </div>
    </section>
</template>

<script setup>
import EmailForm from '../components/EmailForm.vue'
import { social } from '../content/site.js'

const year = new Date().getFullYear()

function openCalendly() {
    if (window.Calendly) {
        window.Calendly.initPopupWidget({
            url: 'https://calendly.com/remolli?hide_landing_page_details=1&hide_gdpr_banner=1',
        })
        return
    }
    window.open('https://calendly.com/remolli', '_blank', 'noopener,noreferrer')
}
</script>

<style scoped>
.ctc {
    background: var(--pf-surface-2);
    border-top: 1px solid var(--pf-border);
}

.ctc-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, .88fr);
    gap: clamp(32px, 5vw, 64px);
    align-items: start;
}

.ctc-cta { margin-top: 30px; }

.ctc-list {
    list-style: none;
    margin: 36px 0 0;
    padding: 0;
    display: grid;
    gap: 9px;
}

.ctc-list a {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    border-radius: var(--pf-r-md);
    border: 1px solid var(--pf-border);
    background: rgba(255, 255, 255, .02);
    color: var(--pf-text);
    text-decoration: none;
    transition: border-color .3s var(--pf-ease), transform .3s var(--pf-ease);
}

.ctc-list a:hover {
    border-color: var(--pf-accent);
    transform: translateX(4px);
}

.ctc-list-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: var(--pf-accent-soft);
    color: var(--pf-accent-2);
}

.ctc-list-text {
    display: grid;
    gap: 2px;
    min-width: 0;
}

.ctc-list-text strong { font-size: .92rem; font-weight: 700; }

.ctc-list-text small {
    font-size: .8rem;
    color: var(--pf-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.ctc-list-arrow {
    margin-left: auto;
    color: var(--pf-muted);
    font-size: .8rem;
}

.ctc-form-title {
    font-size: 1.14rem;
    font-weight: 700;
    margin-bottom: 18px;
}

.ctc-footer {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 24px;
    justify-content: space-between;
    margin-top: 72px;
    padding-top: 26px;
    border-top: 1px solid var(--pf-border);
    color: var(--pf-muted);
    font-size: .84rem;
}

@media (max-width: 900px) {
    .ctc-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
