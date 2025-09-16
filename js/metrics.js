import { getTestMetrics, saveTestMetrics } from "./storage.js"
import { renderMetricsTable } from "./render.js"

export function calculateWPM(correctWords, elapsedSeconds) {
    const minutes = elapsedSeconds / 60
    return minutes > 0
        ? Math.round(correctWords / minutes)
        : minutes
}

export function calculateAccuracy(correctWords, totalWords) {
    return totalWords > 0
        ? Math.round((correctWords / totalWords) * 100)
        : 0
}

export function showResults(typingTest, elapsedSeconds) {
    const wpm = calculateWPM(typingTest.correctWords, elapsedSeconds)
    const accuracy = calculateAccuracy(typingTest.correctLetters, typingTest.totalLetters)

    document.getElementById('wpm').textContent = wpm
    document.getElementById('accuracy').textContent = accuracy
    saveTestMetrics(wpm, accuracy)
    renderMetricsTable(getTestMetrics())

    const metrics = getTestMetrics()
    if (metrics.length > 1) {
        const prev = metrics[metrics.length - 2]
        let improvementMsg = ''
        if (wpm > prev.wpm) {
            improvementMsg = '↑ WPM improved'
        } else if (wpm < prev.wpm) {
            improvementMsg = '↓ WPM decreased' 
        } else {
            improvementMsg = 'WPM unchanged'
        }

        document.getElementById('improvement-msg').textContent = improvementMsg
    }
}
    
export function updateMetricsDisplay(typingTest) {
  if (!typingTest || !typingTest.startTime) return
  
  const elapsedSeconds = (Date.now() - typingTest.startTime) / 1000
  const wpm = calculateWPM(typingTest.correctWords, elapsedSeconds)
  const accuracy = calculateAccuracy(typingTest.correctLetters, typingTest.totalLetters)
  
  document.getElementById('wpm').textContent = wpm
  document.getElementById('accuracy').textContent = accuracy
}

