function resetRestart(timer, userInput, TIMER_DURATION) {
    if (timer) timer.stop()
        document.getElementById('timer').textContent = `Time left (seconds): ${TIMER_DURATION}`;
        userInput.value = '';
        document.getElementById('wpm').textContent = '0';
        document.getElementById('accuracy').textContent = '0';

        const spans = document.querySelectorAll('#test-text span');
        spans.forEach(span => span.classList.remove('current-word', 'correct', 'incorrect'));
}

export function resetTest(loadNewTest, timer, userInput, TIMER_DURATION ) {
    resetRestart(timer, userInput, TIMER_DURATION)
    loadNewTest()
    userInput.focus()

}

export function restartTest(timer, typingTest, userInput, TIMER_DURATION, startTest) {

    resetRestart(timer, userInput, TIMER_DURATION)
    userInput.disabled = false
    typingTest.start()
    userInput.focus()
}


export function attachControlListeners(resetTest, restartTest) {
    document.getElementById('reset-btn').addEventListener('click', resetTest)
    
    document.getElementById('restart-btn').addEventListener('click', restartTest)

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            restartTest()
        } else if (e.key === 'Escape') {
            resetTest()
        }
    })
}