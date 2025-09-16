export class Timer {
    constructor (duration, onTick, onEnd) {
        this.duration = duration
        this.timeLeft = duration
        this.onTick = onTick
        this.onEnd = onEnd
        this.interval = null
    }

    start() {
            this.timeLeft = this.duration
            this.onTick(this.timeLeft)
            this.interval = setInterval(() => {
                this.timeLeft--
                this.onTick (this.timeLeft)
                if (this.timeLeft <= 0) {
                    this.stop()
                    if (this.onEnd) this.onEnd()
                }
            }, 1000)
        }

        stop() {
            clearInterval(this.interval)
            this.interval = null
        }

        reset() {
            this.stop()
            this.timeLeft = this.duration
            this.onTick(this.timeLeft)
        }

        finish() {
            this.endTime = Date.now()
        }

        getElapsedSeconds() {
            if (!this.startTime) return 0
            return Math.floor(((this.endTime || Date.now()) - this.startTime) / 1000)
        }
}

    

