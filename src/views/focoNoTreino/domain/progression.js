/**
 * Progressão dupla — porte de `ProgressionEngine.next` em
 * `workout-app/lib/features/workout_session/domain/progression_engine.dart`.
 *
 * Primeiro as repetições, depois a carga: com a mesma carga até fazer o topo
 * da faixa em todas as séries; aí sobe um degrau e volta ao piso. Nunca pede
 * dois avanços de uma vez.
 */
export const RANGE_WIDTH = 2

/** Degrau de carga em kg (o app só usa 5 quando a pessoa registra em libras). */
export function step(equipment) {
    switch (equipment) {
        case 'dumbbell': return 2
        case 'kettlebell': return 4
        case 'barbell':
        case 'machine':
        case 'cable': return 2.5
        default: return 1
    }
}

/**
 * @param {{load:number, reps:number}[]} lastSets  séries de trabalho da última vez
 * @returns {{kind:'increaseLoad'|'addReps', load:number, reps:number}|null}
 */
export function next(lastSets, topReps, equipment) {
    if (equipment === 'bodyweight') return null
    const loaded = lastSets.filter((s) => s.load > 0)
    if (!loaded.length || topReps <= 0) return null
    const work = Math.max(...loaded.map((s) => s.load))
    const atWork = loaded.filter((s) => s.load === work)
    const floor = Math.max(1, topReps - RANGE_WIDTH)
    if (atWork.every((s) => s.reps >= topReps)) {
        return { kind: 'increaseLoad', load: work + step(equipment), reps: floor }
    }
    const weakest = Math.min(...atWork.map((s) => s.reps))
    return { kind: 'addReps', load: work, reps: Math.min(topReps, Math.max(floor, weakest + 1)) }
}
