<template>
    <div class="fnt-demo fnt-pb" :class="{ 'is-done': !!plan }">
        <canvas ref="canvasEl" class="fnt-demo-confetti" aria-hidden="true"></canvas>

        <div class="fnt-demo-top">
            <div>
                <small>{{ plan ? 'Seu plano da semana' : `Pergunta ${step + 1} de 3` }}</small>
                <strong>{{ plan ? summary : QUESTIONS[step].title }}</strong>
            </div>
        </div>

        <div v-if="!plan" class="fnt-pb-bar" aria-hidden="true">
            <span v-for="i in 3" :key="i" :class="{ 'is-on': i - 1 <= step }"></span>
        </div>

        <!-- Perguntas -->
        <transition name="fnt-demo-fade" mode="out-in">
            <div v-if="!plan" :key="step" class="fnt-pb-options" role="group" :aria-label="QUESTIONS[step].title">
                <button
                    v-for="o in QUESTIONS[step].options"
                    :key="o.value"
                    type="button"
                    class="fnt-pb-opt"
                    @click="answer(o.value)">
                    <span class="fnt-pb-emoji" aria-hidden="true">{{ o.emoji }}</span>
                    <span>
                        <strong>{{ o.label }}</strong>
                        <small v-if="o.hint">{{ o.hint }}</small>
                    </span>
                </button>
                <button v-if="step > 0" type="button" class="fnt-demo-link" @click="step -= 1">Voltar</button>
            </div>

            <!-- Resultado -->
            <div v-else key="plan">
                <div class="fnt-pb-week" role="list" aria-label="Semana">
                    <div
                        v-for="d in plan.week"
                        :key="d.weekday"
                        role="listitem"
                        class="fnt-pb-day"
                        :class="`is-${d.kind}`">
                        <span class="fnt-pb-wd">{{ WEEKDAY_SHORT[d.weekday - 1] }}</span>
                        <span class="fnt-pb-tag">
                            {{ d.kind === 'strength' ? plan.workouts[d.slot].letter : d.kind === 'cardio' ? '🏃' : '—' }}
                        </span>
                    </div>
                </div>

                <div class="fnt-pb-tabs" role="tablist">
                    <button
                        v-for="(w, i) in plan.workouts"
                        :key="w.letter"
                        type="button"
                        role="tab"
                        :aria-selected="tab === i"
                        :class="{ 'is-on': tab === i }"
                        @click="tab = i">
                        Treino {{ w.letter }}
                    </button>
                    <span v-if="plan.cardioDays" class="fnt-pb-cardio">🏃 {{ plan.cardio.name }} {{ plan.cardio.intensity }} · {{ plan.cardio.minutes }} min</span>
                </div>

                <div class="fnt-pb-workout">
                    <small>{{ plan.workouts[tab].title }}</small>
                    <ul>
                        <li v-for="e in shown" :key="e.name">
                            <span>{{ e.name }}</span>
                            <b>{{ e.sets }} × {{ e.reps }}{{ e.unit === 's' ? ' s' : '' }}</b>
                        </li>
                    </ul>
                    <p v-if="hidden > 0" class="fnt-pb-more">+ {{ hidden }} {{ hidden === 1 ? 'exercício' : 'exercícios' }} · descanso de {{ plan.workouts[tab].exercises[0].rest }} s entre séries</p>
                    <p v-else class="fnt-pb-more">Descanso de {{ plan.workouts[tab].exercises[0].rest }} s entre séries</p>
                </div>

                <div v-if="showProgram" class="fnt-pb-program">
                    <span class="fnt-pb-emoji" aria-hidden="true">🧭</span>
                    <div>
                        <strong>Novo no treino? Siga o programa guiado.</strong>
                        <p>"Começando na musculação": 4 semanas de corpo inteiro. A 1ª semana é leve, com {{ BEGINNER_PROGRAM.schedule[0].sets }} séries, e o programa avança a cada treino feito — se você faltar, ele espera.</p>
                    </div>
                </div>

                <div class="fnt-demo-result">
                    <strong>No app isso fica pronto em 1 minuto.</strong>
                    <p>Com carga sugerida para cada exercício e os exercícios escolhidos pelo equipamento que você tem.</p>
                    <StoreButtons location="demo_plano" center />
                    <button type="button" class="fnt-demo-link" @click="reset">Montar outro</button>
                </div>
            </div>
        </transition>

        <p v-if="!plan" class="fnt-demo-hint">Exemplo com exercícios do catálogo do app. No app, o plano também considera o seu equipamento.</p>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onUnmounted } from 'vue'
import StoreButtons from '@/views/focoNoTreino/components/StoreButtons.vue'
import { useConfetti } from '@/views/focoNoTreino/composables/useConfetti.js'
import { track } from '@/views/focoNoTreino/composables/useReveal.js'
import { buildWeek, WEEKDAY_SHORT, BEGINNER_PROGRAM } from '@/views/focoNoTreino/domain/planPreview.js'

const QUESTIONS = [
    {
        key: 'goal',
        title: 'Qual é o seu objetivo?',
        options: [
            { value: 'gainMuscle', label: 'Ganhar massa', emoji: '💪' },
            { value: 'loseFat', label: 'Perder gordura', emoji: '🔥' },
            { value: 'conditioning', label: 'Condicionamento', emoji: '⚡' },
            { value: 'health', label: 'Saúde e disposição', emoji: '❤️', hint: 'Força leve, sem impacto, e caminhada' }
        ]
    },
    {
        key: 'level',
        title: 'Você já treina?',
        options: [
            { value: 'beginner', label: 'Estou começando', emoji: '🌱', hint: 'Nunca treinei ou parei faz tempo' },
            { value: 'intermediate', label: 'Treino há alguns meses', emoji: '🏋️' },
            { value: 'advanced', label: 'Treino há anos', emoji: '🏆' }
        ]
    },
    {
        key: 'days',
        title: 'Quantos dias por semana?',
        options: [2, 3, 4, 5, 6].map((d) => ({ value: d, label: `${d} dias`, emoji: ['✌️', '👌', '💯', '🔥', '🚀'][d - 2] }))
    }
]

const GOAL_LABEL = { gainMuscle: 'Ganhar massa', loseFat: 'Perder gordura', conditioning: 'Condicionamento', health: 'Saúde e disposição' }
const SHOWN = 5

const step = ref(0)
const answers = reactive({ goal: null, level: null, days: null })
const plan = ref(null)
const tab = ref(0)
const canvasEl = ref(null)
const { burst, stop } = useConfetti()

const summary = computed(() => `${GOAL_LABEL[answers.goal]} · ${answers.days}x por semana`)
const shown = computed(() => plan.value.workouts[tab.value].exercises.slice(0, SHOWN))
const hidden = computed(() => plan.value.workouts[tab.value].exercises.length - SHOWN)
const showProgram = computed(() =>
    answers.level === 'beginner' && answers.goal !== 'health' && BEGINNER_PROGRAM.allowedDaysPerWeek.includes(answers.days))

function answer(value) {
    if (step.value === 0) track('demo_start', { demo: 'plano', page: 'foco-no-treino' })
    answers[QUESTIONS[step.value].key] = value
    if (step.value < 2) {
        step.value += 1
        return
    }
    plan.value = buildWeek({ goal: answers.goal, level: answers.level, days: answers.days })
    tab.value = 0
    burst(canvasEl.value, 60)
    track('demo_complete', { demo: 'plano', goal: answers.goal, level: answers.level, days: answers.days, page: 'foco-no-treino' })
}

function reset() {
    stop()
    plan.value = null
    step.value = 0
}

onUnmounted(stop)
</script>

<style scoped>
.fnt-pb-bar {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    margin-bottom: 14px;
}
.fnt-pb-bar span {
    height: 6px;
    border-radius: 999px;
    background: var(--fnt-surface-high);
    transition: background .3s ease;
}
.fnt-pb-bar span.is-on { background: var(--fnt-accent); }

.fnt-pb-options { display: grid; gap: 8px; }
.fnt-pb-opt {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 13px 14px;
    border-radius: var(--fnt-r-md);
    border: 1px solid var(--fnt-border-strong);
    background: var(--fnt-surface);
    color: var(--fnt-text);
    text-align: left;
    cursor: pointer;
    transition: background .2s ease, border-color .2s ease, transform .12s ease;
}
.fnt-pb-opt:hover { background: var(--fnt-surface-high); border-color: rgba(0, 230, 118, .45); }
.fnt-pb-opt:active { transform: scale(.985); }
.fnt-pb-opt strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: 1rem;
}
.fnt-pb-opt small { font-size: .8rem; color: var(--fnt-muted); }
.fnt-pb-emoji { flex: none; font-size: 1.35rem; line-height: 1; }

.fnt-pb-week {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 5px;
    margin-bottom: 14px;
}
.fnt-pb-day {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    padding: 8px 0;
    border-radius: 12px;
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
}
.fnt-pb-wd { font-size: .68rem; color: var(--fnt-muted); font-weight: 700; }
.fnt-pb-tag {
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: .95rem;
    color: var(--fnt-muted);
}
.fnt-pb-day.is-strength { background: rgba(0, 230, 118, .12); border-color: rgba(0, 230, 118, .45); }
.fnt-pb-day.is-strength .fnt-pb-tag { color: var(--fnt-accent); }
.fnt-pb-day.is-cardio { background: rgba(255, 138, 61, .1); border-color: rgba(255, 138, 61, .4); }

.fnt-pb-tabs {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-bottom: 10px;
}
.fnt-pb-tabs button {
    padding: 7px 13px;
    border-radius: 999px;
    border: 1px solid var(--fnt-border-strong);
    background: transparent;
    color: var(--fnt-muted);
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    font-size: .82rem;
    cursor: pointer;
}
.fnt-pb-tabs button.is-on {
    background: var(--fnt-accent);
    border-color: var(--fnt-accent);
    color: var(--fnt-on-accent);
}
.fnt-pb-cardio {
    font-size: .78rem;
    font-weight: 700;
    color: #FF8A3D;
    margin-left: auto;
}

.fnt-pb-workout {
    padding: 12px 14px;
    border-radius: var(--fnt-r-md);
    background: var(--fnt-surface);
    border: 1px solid var(--fnt-border);
}
.fnt-pb-workout > small {
    display: block;
    font-size: .74rem;
    font-weight: 700;
    letter-spacing: .6px;
    text-transform: uppercase;
    color: var(--fnt-muted);
    margin-bottom: 6px;
}
.fnt-pb-workout ul { list-style: none; margin: 0; padding: 0; }
.fnt-pb-workout li {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 7px 0;
    border-bottom: 1px solid var(--fnt-border);
    font-size: .93rem;
}
.fnt-pb-workout li b {
    flex: none;
    font-family: 'Alexandria', sans-serif;
    font-weight: 700;
    color: var(--fnt-accent);
    font-variant-numeric: tabular-nums;
}
.fnt-pb-more { margin: 8px 0 0; font-size: .8rem; color: var(--fnt-muted); }

.fnt-pb-program {
    display: flex;
    gap: 12px;
    margin-top: 12px;
    padding: 12px 14px;
    border-radius: var(--fnt-r-md);
    border: 1px solid rgba(139, 92, 246, .4);
    background: rgba(139, 92, 246, .09);
}
.fnt-pb-program strong {
    display: block;
    font-family: 'Alexandria', sans-serif;
    font-weight: 800;
    font-size: .95rem;
    margin-bottom: 4px;
}
.fnt-pb-program p { margin: 0; font-size: .84rem; line-height: 1.5; color: var(--fnt-muted); }
</style>
