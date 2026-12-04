<template>
    <form ref="form" class="mail" @submit.prevent="sendEmail">
        <label class="mail-field">
            <span>Nome *</span>
            <input v-model="formData.name" name="name" type="text" required autocomplete="off" placeholder="Como você se chama" />
        </label>

        <label class="mail-field">
            <span>E-mail *</span>
            <input v-model="formData.email" name="email" type="email" required autocomplete="off" placeholder="nome@empresa.com" />
        </label>

        <label class="mail-field">
            <span>Telefone (opcional)</span>
            <input v-model="formData.phone" name="phone" type="tel" autocomplete="off" placeholder="(00) 00000-0000" />
        </label>

        <label class="mail-field">
            <span>Mensagem *</span>
            <textarea v-model="formData.message" name="message" required rows="4" autocomplete="off" placeholder="Conte o que você precisa construir"></textarea>
        </label>

        <button class="pf-btn pf-btn--primary mail-submit" type="submit" :disabled="sending">
            <i :class="sending ? 'pi pi-spinner pi-spin' : 'pi pi-send'" aria-hidden="true"></i>
            {{ sending ? 'Enviando…' : 'Enviar mensagem' }}
        </button>

        <p v-if="feedback" class="mail-feedback" :class="'is-' + feedback.type" role="status">
            {{ feedback.text }}
        </p>
    </form>
</template>

<script setup>
import { ref } from 'vue'
import emailjs from '@emailjs/browser'

const form = ref(null)
const sending = ref(false)
const feedback = ref(null)

const empty = { name: '', phone: '', email: '', message: '' }
const formData = ref({ ...empty })

async function sendEmail() {
    feedback.value = null

    /**
     * O terceiro argumento tem que ser o elemento, não a string `'form'`.
     *
     * Antes era `'form'`, que o emailjs trata como seletor CSS: ele pegava o
     * PRIMEIRO `<form>` do documento. Funcionava por acidente, porque este é
     * o único da página — bastaria outro formulário aparecer antes no DOM para
     * o envio levar os campos errados, sem erro nenhum. O `ref` já existia no
     * template e não era usado.
     */
    const element = form.value
    if (!element) return

    sending.value = true
    try {
        await emailjs.sendForm(
            process.env.VUE_APP_SERVICE_ID,
            process.env.VUE_APP_TEMPLATE_ID,
            element,
            { publicKey: process.env.VUE_APP_PUBLIC_ID }
        )
        formData.value = { ...empty }
        feedback.value = { type: 'ok', text: 'Mensagem enviada. Respondo em breve.' }
    } catch (error) {
        feedback.value = {
            type: 'error',
            text: 'Não consegui enviar agora. Me chame no e-mail ou no LinkedIn.',
        }
    } finally {
        sending.value = false
    }
}
</script>

<style scoped>
.mail {
    display: grid;
    gap: 15px;
}

.mail-field {
    display: grid;
    gap: 7px;
}

.mail-field > span {
    font-size: .84rem;
    font-weight: 700;
    color: var(--pf-text-2);
}

.mail-field input,
.mail-field textarea {
    width: 100%;
    padding: 13px 15px;
    border-radius: var(--pf-r-sm);
    border: 1px solid var(--pf-border-strong);
    background: rgba(255, 255, 255, .02);
    color: var(--pf-text);
    font-family: inherit;
    font-size: .94rem;
    resize: none;
    transition: border-color .3s var(--pf-ease), background-color .3s var(--pf-ease);
}

.mail-field input::placeholder,
.mail-field textarea::placeholder { color: var(--pf-muted); }

.mail-field input:focus,
.mail-field textarea:focus {
    outline: none;
    border-color: var(--pf-accent);
    background: rgba(255, 255, 255, .04);
}

.mail-submit {
    justify-self: start;
    margin-top: 4px;
}

.mail-submit[disabled] {
    opacity: .7;
    cursor: progress;
}

.mail-feedback {
    font-size: .88rem;
    font-weight: 600;
}

.mail-feedback.is-ok { color: #34D399; }
.mail-feedback.is-error { color: #F87171; }
</style>
