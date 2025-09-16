import { Timer } from './timer.js'
import { TypingTest } from './inputHandler.js'
import { fetchRandomText } from "./fetching.js"
import { renderTestText, renderMetricsTable } from "./render.js"
import { showResults, updateMetricsDisplay } from "./metrics.js"
import { getTestMetrics } from "./storage.js"
import { attachControlListeners, resetTest, restartTest } from './controls.js'

let timer = null
let typingTest = null
const TIMER_DURATION = 60

const userInput = document.getElementById('user-input')

/**
 * Loads a new random test text, renders it, and prepares TypingTest instance.
 * Handles error messages via renderTestText
 */ 

function loadNewTest() {
    fetchRandomText().then(text => {
        renderTestText(text) 
        if (!text.startsWith('Error loading')) {
            typingTest = new TypingTest(text)
        }
    })
}

loadNewTest()

function startTest() {
    typingTest.start()
    timer = new Timer(
        TIMER_DURATION,
        (timeLeft) => {
            document.getElementById ('timer').textContent = `Time left (seconds): ${timeLeft}`
            updateMetricsDisplay(typingTest)
        },
        () => endTest()
    )
    timer.start()
}

function endTest() {
    if (timer) timer.stop()
    typingTest.finish()
    userInput.disabled = true
    
    const elapsedSeconds = typingTest.endTime && typingTest.startTime
         ? Math.floor((typingTest.endTime - typingTest.startTime) / 1000)
         : 60
    
    showResults(typingTest, elapsedSeconds)
}


function getTestText() {
    return Array.from(document.querySelectorAll('#test-text span'))
        .map(span => span.textContent)
        .join('')
}

let testStarted = false

userInput.addEventListener('input', function () {
    if (!testStarted) {
        startTest()
        testStarted = true
    }

    const input = userInput.value
    const spans = document.querySelectorAll('#test-text span')
    typingTest.handleInput(input, spans)

    updateMetricsDisplay(typingTest)

    if (input.length >= getTestText().length) {
        endTest()
    }
})

attachControlListeners(
    () => { 
        resetTest(loadNewTest, timer, userInput, TIMER_DURATION)
        testStarted = false
    },
    () => {
        restartTest(timer, typingTest, userInput, TIMER_DURATION, startTest)
        testStarted = false
    }
    
)

renderMetricsTable(getTestMetrics())
