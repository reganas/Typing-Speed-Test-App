export async function fetchRandomText() {
    try {
        const response = await fetch('./text/texts.json')
        if (!response.ok) {
            throw new Error('Failed to fetch texts')
        }
        const texts = await response.json()
        const randomIndex = Math.floor(Math.random() * texts.length)
        let text = texts[randomIndex]
        text = text.toLowerCase().replace(/[^a-z ]/g, '')
        return text

    } catch (error) {
        console.error(error)
        return 'Error loading the text. Please try again.'
    }
}