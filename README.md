# Greeting Web Application

A modern greeting web app with label, text input, Greet button, dynamic greeting message, and 3 random background animations (confetti, party popper, glowing burst).

## Features

- **Enter Your Name** label
- Text input with placeholder "Type your name here"
- **Greet** button
- Dynamic "Hello, [name]!" message below the button
- 3 animations (randomly selected per click): Confetti, Party Popper, Glowing Burst
- Animations clear properly between clicks (no overlap)

## Project Structure

```
greetings/
├── index.html          # Main HTML entry
├── css/
│   └── styles.css      # Styles and 3 animation keyframes
├── js/
│   └── app.js          # App logic and animations
├── tests/
│   └── run-tests.js    # Automated test suite
├── package.json
└── README.md
```

## Run the App

```bash
npm start
```

Then open **http://localhost:3000** in your browser.  
You can also open `index.html` directly in a browser.

## Run Tests

```bash
npm test
```
