/**
 * Sequência semanal — o essencial de `WeeklyStreakEngine.compute` em
 * `workout-app/lib/features/gamification/domain/weekly_streak_engine.dart`.
 *
 * A semana conta quando os dias distintos com treino atingem a meta; a semana
 * em curso nunca quebra a sequência antes de acabar, só soma quando é batida.
 * Na demo as semanas anteriores já vêm cumpridas ([priorWeeks]).
 */
export function weekResult({ trainedWeekdays, goal, priorWeeks }) {
    const done = new Set(trainedWeekdays).size
    const g = Math.min(7, Math.max(1, goal))
    const met = done >= g
    return {
        done,
        goal: g,
        met,
        remaining: Math.max(0, g - done),
        current: met ? priorWeeks + 1 : priorWeeks
    }
}

/**
 * A sequência DIÁRIA antiga, para comparação: dias seguidos com treino que
 * terminam no último dia marcado da semana. Era o que punia quem descansava.
 */
export function dailyStreak(trainedWeekdays) {
    const days = new Set(trainedWeekdays)
    if (!days.size) return 0
    let d = Math.max(...days)
    let run = 0
    while (days.has(d)) { run++; d-- }
    return run
}
