export function saveTestMetrics(wpm, accuracy) {
    let metrics = JSON.parse(localStorage.getItem('typingMetrics') || '[]')
    metrics.push({
        wpm,
        accuracy,
        timestamp: new Date().toISOString()
    })
    metrics = metrics.slice(-5)
    localStorage.setItem('typingMetrics', JSON.stringify(metrics))
}

export function getTestMetrics() {
    return JSON.parse(localStorage.getItem('typingMetrics') || '[]')
}