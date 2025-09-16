export function renderTestText(text) {
    const testTextDiv = document.getElementById('test-text')
    const userInput = document.getElementById('user-input')
    testTextDiv.innerHTML = ''

    if (text.startsWith('Error loading')) {
        testTextDiv.textContent = text
        testTextDiv.style.color = 'red'
        if (userInput) userInput.disabled = true
        return
    } else {
        testTextDiv.style.color = ''
        if (userInput) userInput.disabled = false
    }

    // Render each character as a span for highlighting
    text.split('').forEach(char => {
        const span = document.createElement('span')
        span.textContent = char
        testTextDiv.appendChild(span)
    });
}

export function renderMetricsTable(metrics) {
    const tbody = document.querySelector('#metrics-table tbody')
    tbody.innerHTML = ''
    metrics.forEach((entry, idx) => {
        const tr = document.createElement('tr')
        tr.innerHTML = `
            <td>${idx + 1}</td>
            <td>${entry.wpm}</td>
            <td>${entry.accuracy}</td>
            <td>${new Date(entry.timestamp).toLocaleString()}</td>
        `
        tbody.appendChild(tr)
    })

}