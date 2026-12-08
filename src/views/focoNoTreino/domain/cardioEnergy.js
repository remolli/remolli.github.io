/**
 * Gasto energético de cárdio — porte fiel de
 * `workout-app/lib/features/cardio/domain/cardio_energy.dart` (equações
 * metabólicas do ACSM) e do BMR de
 * `workout-app/lib/features/workout_session/domain/athlete_profile.dart`
 * (Mifflin-St Jeor). A calculadora da landing mostra o MESMO número que o app
 * mostraria para os mesmos ajustes: se a fórmula mudar lá, muda aqui.
 */

const RESTING_VO2 = 3.5
const RUNNING_THRESHOLD_KMH = 6.4
const KCAL_PER_LITER_O2 = 5.0

const metersPerMin = (kmh) => kmh * 1000 / 60
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

function walkingVo2(kmh, grade) {
    const s = metersPerMin(kmh)
    return 0.1 * s + 1.8 * s * grade + RESTING_VO2
}

function runningVo2(kmh, grade, machine) {
    const s = metersPerMin(kmh)
    return 0.2 * s + (machine ? 0.9 : 1.8) * s * grade + RESTING_VO2
}

export function wattsFor(level, rpm) {
    const base = 20 + 11 * (clamp(level, 1, 20) - 1)
    const cadence = clamp(rpm, 30, 130) / 70
    return clamp(base * cadence, 10, 400)
}

const cyclingVo2 = (watts, massKg) => 10.8 * watts / massKg + 7.0

function outdoorBikeMet(kmh) {
    if (kmh < 16) return 4.0
    if (kmh < 19) return 6.8
    if (kmh < 22) return 8.0
    if (kmh < 25) return 10.0
    if (kmh < 30) return 12.0
    return 15.8
}

const steppingVo2 = (stepsPerMin, h) => 0.2 * stepsPerMin + 1.8 * h * stepsPerMin + RESTING_VO2

/**
 * @param {object} p  { modality: 'treadmill'|'walking'|'running'|'bike'|'stairs',
 *                      machine, speedKmh, inclinePct, resistanceLevel, cadenceRpm,
 *                      stepsPerMin, stepHeightM }
 */
export function vo2(p, massKg) {
    const grade = (p.inclinePct || 0) / 100
    const speed = p.speedKmh || 0
    let r
    switch (p.modality) {
        case 'walking': r = walkingVo2(speed, grade); break
        case 'running': r = runningVo2(speed, grade, !!p.machine); break
        case 'treadmill':
            r = speed < RUNNING_THRESHOLD_KMH ? walkingVo2(speed, grade) : runningVo2(speed, grade, true)
            break
        case 'bike':
            r = p.machine
                ? cyclingVo2(wattsFor(p.resistanceLevel ?? 8, p.cadenceRpm ?? 70), massKg)
                : outdoorBikeMet(speed) * RESTING_VO2
            break
        case 'stairs':
            r = steppingVo2(p.stepsPerMin ?? 60, p.stepHeightM ?? (p.machine ? 0.20 : 0.17))
            break
        default: r = 7.0 * RESTING_VO2
    }
    return clamp(r, RESTING_VO2, 90)
}

export const met = (p, massKg) => vo2(p, massKg) / RESTING_VO2
export const kcalPerMinute = (p, massKg) => vo2(p, massKg) * massKg / 1000 * KCAL_PER_LITER_O2

export function hasDistance(p) {
    if (p.modality === 'stairs') return false
    if (p.modality === 'bike' && p.machine) return false
    return true
}

/** Mifflin-St Jeor, kcal/dia. sex: 'male' | 'female' | 'unspecified'. */
export function bmrKcalPerDay({ weightKg, heightCm, age, sex }) {
    const base = 10 * weightKg + 6.25 * heightCm - 5 * age
    if (sex === 'male') return base + 5
    if (sex === 'female') return base - 161
    return base - 78
}

/** Uma sessão de ritmo constante — o caso de um único segmento do `accumulate`. */
export function session(p, athlete, minutes) {
    const seconds = Math.round(minutes * 60)
    if (seconds <= 0) return { kcal: 0, netKcal: 0, seconds: 0, distanceKm: 0, avgMet: 0, paceMinPerKm: null }
    const mass = athlete.weightKg
    const kcal = kcalPerMinute(p, mass) * (seconds / 60)
    const distanceKm = hasDistance(p) && p.speedKmh > 0 ? p.speedKmh * seconds / 3600 : 0
    const resting = bmrKcalPerDay(athlete) / 86400 * seconds
    return {
        kcal,
        netKcal: clamp(kcal - resting, 0, kcal),
        seconds,
        distanceKm,
        avgMet: met(p, mass),
        paceMinPerKm: distanceKm > 0 ? (seconds / 60) / distanceKm : null
    }
}
