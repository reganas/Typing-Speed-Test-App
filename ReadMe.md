# Typing Speed Test App

A web application that allows users to test their typing speed and accuracy, track their progress, and view previous results. 

---

## Features

- Fetches random text from a local JSON file using the Fetch API
- Highlights correct (green) and incorrect (red) characters as you type
- Highlights the current word for better focus
- Starts a 60-second timer when typing begins
- Calculates and displays Words Per Minute (WPM) and accuracy (%)
- Stores and displays previous results in a table (using localStorage)
- Shows improvement or decline after each attempt
- Allows reset/restart via buttons or keyboard (Enter/Esc)
- Responsive and user-friendly design
- Modular code structure with module imports/exports
- Handles and displays errors for failed API requests

---

## Demo

![Demo Screenshot](./demo/demo-screenshot.png)  

---

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- No build tools or frameworks required

### Installation

1. **Clone or download this repository:**

```Bash
git clone git@github.com:TuringCollegeSubmissions/jsteik-WD2.2.2.5.git
```

2. **Ensure the following files are present:**
   - index.html
   - styles.css
   - controls.js
   - app.js
   - api.js
   - ui.js
   - timer.js
   - typingTest.js
   - metrics.js
   - storage.js
   - texts.json

### Running the App

1. Open ***index.html*** in your browser.
2. Start typing in the input box to begin the test.
3. View your results and previous attempts in the results table.

---

## File Structure

```
/Speed-Test-App
├── README.md
├── .gitignore
├── index.html
├── text/
   ├── texts.json
├── css/
   ├── styles.css
├── app.js
├──js/
   ├── api.js
   ├── ui.js
   ├── timer.js
   ├── typingTest.js
   ├── metrics.js
   ├── storage.js
   ├── controls.js
```

---

## How It Works

- **Text Fetching:** Loads a random text from ***texts.json*** using the Fetch API.
- **Typing Logic:** As you type, each character is compared to the displayed text and highlighted accordingly.
- **Timer:** Starts on first input, runs for 60 seconds, and then ends the test.
- **Metrics:** Calculates WPM and accuracy, stores results in localStorage, and displays them in a table.
- **User Experience:** Reset/restart via buttons or keyboard shortcuts. Error messages are shown if text fetching fails.

---

## Customization

- **Add more texts:** Edit ***texts.json*** to include more or different typing texts.
- **Change timer duration:** Modify the timer duration in ***app.js*** and ***timer.js*** if desired.
- **Styling:** Update ***styles.css*** for a different look and feel.

---

## Troubleshooting

- If you see an error message about loading text, ensure ***texts.json*** is present and properly formatted.
- For local file fetches, you may need to run a local server (e.g., `python3 -m http.server`) due to browser security restrictions.

---

## Development Approach

1. Build a basic UI with HTML and CSS to display the test text, input area, timer, and results.
2. Fetch a random text using the fetch API from either a public API or a local JSON file.
3. Display the fetched text for the user to type.
4. Start the timer when the user begins typing.
5. Compare user input to the displayed text in real-time, highlighting correct and incorrect 6. characters.
6. Allow the use of backspace to correct mistakes.
7. End the test after 60 seconds or when the text is completed, then display WPM and accuracy.
8. Implement reset and restart functionality, including Enter and Esc key shortcuts.
9. Store each test’s metrics (speed, accuracy, timestamp) in local storage.
10. Retrieve and display previous results in a table or chart, indicating user improvement.
11. Split the code into modules (API, UI, metrics, storage, etc.).
12. Refactor logic into separate objects or classes where appropriate.
13. Add necessary documentation to the code and final touches

---

## License

- Developed by Justinas Steikunas
