/**
 * Prévia do plano semanal que o app monta no primeiro acesso.
 *
 * A ESTRUTURA é espelho fiel do app:
 * - quantos dias são de força e quantos de cárdio, a divisão e os dias da
 *   semana: `WeeklyPlanBuilder` em
 *   `workout-app/lib/features/plan/domain/weekly_plan_builder.dart`;
 * - séries, repetições, descanso e quantos exercícios por treino:
 *   `LevelPrescription` em
 *   `workout-app/lib/features/workouts/domain/level_prescription.dart`.
 *
 * Os EXERCÍCIOS são uma amostra fixa do catálogo do app, porque no app quem
 * escolhe é o `WorkoutSuggestionEngine`, que também olha o equipamento e o
 * histórico da pessoa. A landing deixa isso claro no texto.
 */

export const GOALS = ['gainMuscle', 'loseFat', 'conditioning', 'health']
export const LEVELS = ['beginner', 'intermediate', 'advanced']
const MAX_DAYS = 6
const MIN_STRENGTH = 2
const MAX_HEALTH_STRENGTH = 3

const SHARE = { gainMuscle: 1.0, loseFat: 0.65, conditioning: 0.5, health: 0.5 }

export function strengthDaysFor(goal, days) {
    const total = Math.min(MAX_DAYS, Math.max(1, days))
    if (total <= MIN_STRENGTH) return total
    const strength = Math.round(total * SHARE[goal])
    const cap = goal === 'health' ? MAX_HEALTH_STRENGTH : total
    const hi = Math.min(total, Math.max(MIN_STRENGTH, cap))
    return Math.min(hi, Math.max(MIN_STRENGTH, strength))
}

const UPPER = ['chest', 'back', 'shoulders', 'arms']
const LOWER = ['legs', 'abs']
const FULL = ['fullBody']

export function splitFor(strengthDays) {
    if (strengthDays <= 2) return [FULL]
    if (strengthDays === 4) return [UPPER, LOWER]
    if (strengthDays === 5) return [UPPER, LOWER, FULL]
    return [['chest', 'arms'], ['back', 'shoulders'], ['legs', 'abs']]
}

export function splitForGoal(goal, strengthDays) {
    if (goal === 'health') return strengthDays >= 2 ? [FULL, FULL] : splitFor(strengthDays)
    return splitFor(strengthDays)
}

export function weekdaysFor(days) {
    const total = Math.min(MAX_DAYS, Math.max(1, days))
    if (total >= 6) return [1, 2, 3, 4, 5, 6]
    return Array.from({ length: total }, (_, i) => Math.floor((i * 7) / total) + 1)
}

const CARDIO = {
    gainMuscle: { name: 'Caminhada', intensity: 'leve', minutes: 20 },
    loseFat: { name: 'Esteira', intensity: 'moderada', minutes: 30 },
    conditioning: { name: 'Corrida', intensity: 'forte', minutes: 25 },
    health: { name: 'Caminhada', intensity: 'moderada', minutes: 30 }
}

// LevelPrescription
const SETS = { beginner: 3, intermediate: 3, advanced: 4 }
const BASE_COUNT = { beginner: 4, intermediate: 6, advanced: 8 }
const REPS = {
    weighted: { beginner: 12, intermediate: 10, advanced: 8 },
    bodyweight: { beginner: 12, intermediate: 15, advanced: 20 },
    isometric: { beginner: 30, intermediate: 40, advanced: 60 }
}
const REST = {
    weighted: { beginner: 60, intermediate: 90, advanced: 120 },
    bodyweight: { beginner: 45, intermediate: 45, advanced: 60 }
}

export function exerciseCount(level, targetCount) {
    if (targetCount <= 0) return 0
    const base = BASE_COUNT[level]
    if (targetCount <= 2) return base
    return Math.min(base + 3, targetCount * 3)
}

// Amostra do catálogo (nomes exatos do app). `k`: tipo de carga.
const W = 'weighted', B = 'bodyweight', I = 'isometric'
const POOL = {
    chest: [['Supino reto', W], ['Supino inclinado', W], ['Crucifixo com halteres', W], ['Crossover na polia', W]],
    back: [['Puxada frontal', W], ['Remada curvada', W], ['Remada baixa', W], ['Remada unilateral', W]],
    shoulders: [['Elevação lateral', W], ['Crucifixo inverso', W], ['Elevação frontal', W]],
    arms: [['Rosca direta', W], ['Tríceps na corda', W], ['Rosca martelo', W], ['Tríceps francês', W]],
    legs: [['Agachamento livre', W], ['Leg press', W], ['Mesa flexora', W], ['Cadeira extensora', W], ['Stiff', W], ['Panturrilha em pé', W]],
    abs: [['Prancha', I], ['Abdominal supra', B], ['Elevação de pernas', B]],
    fullBody: [['Agachamento livre', W], ['Supino reto com halteres', W], ['Puxada frontal', W], ['Stiff', W], ['Elevação lateral', W], ['Remada baixa', W], ['Rosca alternada', W], ['Prancha', I]],
    fullBodyB: [['Leg press', W], ['Supino inclinado', W], ['Remada unilateral', W], ['Elevação pélvica', W], ['Elevação frontal', W], ['Tríceps pulley', W], ['Abdominal supra', B], ['Panturrilha sentado', W]]
}
// Saúde: sem barra livre e sem salto — máquinas, halteres e peso do corpo
// (mesmo critério do objetivo `FitnessGoal.health` no app).
const HEALTH = {
    fullBody: [['Leg press', W], ['Supino reto com halteres', W], ['Puxada frontal', W], ['Mesa flexora', W], ['Elevação lateral', W], ['Ponte de glúteo', B]],
    fullBodyB: [['Cadeira extensora', W], ['Flexão inclinada', B], ['Remada baixa', W], ['Ponte de glúteo', B], ['Rosca alternada', W], ['Prancha', I]]
}

const TARGET_LABEL = {
    chest: 'Peito', back: 'Costas', shoulders: 'Ombros', arms: 'Braços',
    legs: 'Pernas', abs: 'Abdômen', fullBody: 'Corpo inteiro'
}

function pick(goal, targets, slot, count) {
    const pools = targets.map((t) => {
        if (t === 'fullBody') {
            const src = goal === 'health' ? HEALTH : POOL
            return slot % 2 === 1 ? src.fullBodyB : src.fullBody
        }
        return POOL[t]
    })
    const out = []
    const seen = new Set()
    for (let i = 0; out.length < count && i < 40; i++) {
        const pool = pools[i % pools.length]
        const ex = pool[Math.floor(i / pools.length) % pool.length]
        if (!seen.has(ex[0])) { seen.add(ex[0]); out.push(ex) }
    }
    return out
}

function prescribe([name, kind], level) {
    const reps = REPS[kind][level]
    const rest = REST[kind === I ? B : kind]?.[level] ?? REST.bodyweight[level]
    return { name, sets: SETS[level], reps, unit: kind === I ? 's' : 'reps', rest }
}

const LETTERS = ['A', 'B', 'C']
export const WEEKDAY_SHORT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

/** A semana inteira: sete dias, cada um força, cárdio ou descanso. */
export function buildWeek({ goal, level, days }) {
    const total = Math.min(MAX_DAYS, Math.max(1, days))
    const strengthDays = strengthDaysFor(goal, total)
    const split = splitForGoal(goal, strengthDays)
    const training = weekdaysFor(total)
    const strengthW = training.slice(0, strengthDays)
    const cardioW = training.slice(strengthDays)
    const cardio = CARDIO[goal]

    const workouts = split.map((targets, slot) => {
        const count = exerciseCount(level, targets.length)
        return {
            letter: LETTERS[slot],
            title: targets.map((t) => TARGET_LABEL[t]).join(' + '),
            exercises: pick(goal, targets, slot, count).map((e) => prescribe(e, level))
        }
    })

    const week = []
    for (let wd = 1; wd <= 7; wd++) {
        const si = strengthW.indexOf(wd)
        if (si >= 0) {
            week.push({ weekday: wd, kind: 'strength', slot: si % split.length })
        } else if (cardioW.includes(wd)) {
            week.push({ weekday: wd, kind: 'cardio', cardio })
        } else {
            week.push({ weekday: wd, kind: 'rest' })
        }
    }
    return { week, workouts, strengthDays, cardioDays: cardioW.length, cardio }
}

/**
 * Programa "Começando na musculação" — `beginnerStrengthProgram` em
 * `workout-app/lib/features/programs/domain/program.dart`.
 */
export const BEGINNER_PROGRAM = {
    weeks: 4,
    allowedDaysPerWeek: [2, 3],
    schedule: [
        { sets: 2, reps: 12 },
        { sets: 3, reps: 12 },
        { sets: 3, reps: 12 },
        { sets: 3, reps: 10 }
    ]
}
