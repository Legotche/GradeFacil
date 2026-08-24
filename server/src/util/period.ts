export function getLastPeriod(date: Date = new Date()): string {
    return getLastPeriods(1, date)[0]
}

export function getLastPeriods(count: number, date: Date = new Date()): string[] {
    const periods: string[] = []
    let year = date.getFullYear()
    let semester = date.getMonth() < 6 ? 1 : 2

    while (periods.length < count) {
        periods.push(`${year}${semester}`)
        semester -= 1
        if (semester < 1) {
            semester = 2
            year -= 1
        }
    }

    return periods
}