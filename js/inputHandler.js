export class TypingTest {
    constructor(testText) {
        this.testText = testText
        this.userInput = ''
        this.correctWords = 0
        this.correctLetters = 0
        this.totalLetters = 0
        this.startTime = null
        this.endTime = null
    }

    /**
     * Starts the test timer and resets stats
     */
    start() {
        this.startTime = Date.now()
        this.userInput = ''
        this.correctWords = 0
        this.correctLetters = 0
        this.totalLetters = 0
    }

    /**
     * Updates stats based on current user input.
     * Counts correct words and correct letters.
     */
    updateInput(input) {
        this.userInput = input

        const inputWords = input.trim().split(/\s+/)
        const testWords = this.testText.trim().split(/\s+/)

        let correct = 0
        for (let i = 0; i < inputWords.length; i++) {
            if (inputWords[i] === testWords[i]) {
                correct++
            }
        }
        this.correctWords = correct

        let correctLetters = 0
        let totalLetters = input.length
        for (let i = 0; i < input.length; i++) {
            if (input[i] === this.testText[i]) {
                correctLetters++
            }
        }
        this.correctLetters = correctLetters
        this.totalLetters = totalLetters
    }

    /**
     * Marks the end time of the test.
     */
    finish() {
        this.endTime = Date.now()
    }

    handleInput(input, spans) {
        
        spans.forEach(span => {
        span.classList.remove('current-word');
        });

        for (let i = 0; i < spans.length; i++) {
            if (input[i] == null) {
                spans[i].className = ''
            } else if (input[i] === spans[i].textContent) {
                spans[i].className = 'correct'
            } else {
                spans[i].className = 'incorrect'
            }
        }


        const words = this.testText.split(' ')
        let charCount = 0
        let currentWordIndex = 0
        for (let i = 0; i < words.length; i++) {
            charCount += words[i].length
            if (input.length <= charCount + i) {
                currentWordIndex = i
                break
            }
        }

        let start = 0
        for (let i = 0; i < currentWordIndex; i++) {
            start += words[i].length + 1
        }

        let end = start + words[currentWordIndex].length
        for (let i = start; i < end; i++) {
            if (spans[i]) spans[i].classList.add('current-word')
        }

        this.updateInput(input)
    }
}