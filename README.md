# Simon Says Game

A classic memory game built with vanilla JavaScript where players must repeat an increasingly complex sequence of colored buttons. Test your memory and see how far you can go!

## 🎮 Live Demo

[Play the game here](https://prathameshbhosale01.github.io/simon-says-game/)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [How to Play](#how-to-play)
- [Game Rules](#game-rules)
- [Project Structure](#project-structure)
- [Code Highlights](#code-highlights)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## 🎯 Overview

Simon Says is a classic memory game where players must watch and memorize a sequence of colored buttons that light up. With each successful round, the sequence becomes longer and more challenging. This project demonstrates core JavaScript concepts including event handling, DOM manipulation, and game state management.

## ✨ Features

- **Progressive Difficulty**: Each level adds a new color to the sequence
- **Interactive UI**: Visual feedback with color flashing and animations
- **Keyboard Controls**: Press any key to start the game
- **Score Tracking**: Real-time level display
- **Game Over State**: Clear feedback when the player makes a mistake
- **Responsive Design**: Works on desktop and mobile devices
- **Clean Code**: Well-structured and commented for easy understanding

## 🛠️ Technologies Used

| Technology | Purpose |
|-----------|---------|
| HTML5 | Structure and semantic markup |
| CSS3 | Styling, animations, and responsive layout |
| JavaScript (ES6) | Game logic, event handling, and DOM manipulation |
| GitHub Pages | Deployment and hosting |

## 📥 Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Git installed on your system (optional)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/prathameshbhosale01/simon-says-game.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd simon-says-game
   ```

3. **Open the game**
   - Double-click on `index.html`, or
   - Use Live Server in VS Code for hot reload, or
   - Run a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (if http-server is installed)
     npx http-server
     ```

4. **Play the game**
   - Open your browser and navigate to `http://localhost:8000` (if using a server)

## 🎲 How to Play

1. **Start the Game**: Press any key on your keyboard
2. **Watch**: Observe the sequence of colored buttons that flash
3. **Repeat**: Click the buttons in the exact same order
4. **Progress**: Successfully complete the sequence to advance to the next level
5. **Challenge**: Each new level adds one more color to the sequence

## 📖 Game Rules

- The game starts at **Level 0**
- Each level adds **one new color** to the sequence
- You must click the colors in the **exact order** shown
- A **wrong click** ends the game
- Your **highest level** is your score
- Press any key to **restart** after game over

## 📂 Project Structure

```
simon-says-game/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # Game logic and functionality
├── README.md           # Project documentation
└── assets/             # (Optional) Images, sounds, etc.
```

### File Descriptions

- **index.html**: Contains the game layout with four colored buttons and score display
- **style.css**: Defines the visual appearance, button animations, and responsive design
- **script.js**: Implements the core game logic including sequence generation, user input handling, and game state management

## 💻 Code Highlights

### Key Functions

```javascript
// Generate and display game sequence
function levelUp() {
    level++;
    // Add random color to sequence
    // Flash the color
}

// Handle user button clicks
function btnPress() {
    // Check if user input matches game sequence
    // Progress to next level or end game
}

// Check user's answer
function checkAns(idx) {
    // Compare user sequence with game sequence
    // Provide feedback
}
```

### Core Concepts Demonstrated

- **Event Listeners**: Keyboard and mouse event handling
- **Array Manipulation**: Storing and comparing sequences
- **DOM Manipulation**: Updating UI elements dynamically
- **setTimeout()**: Creating timed animations and delays
- **Game State Management**: Tracking level, sequences, and game status

## 🚀 Future Enhancements

- [ ] **Sound Effects**: Add audio feedback for each color
- [ ] **Difficulty Modes**: Easy, Medium, Hard (faster sequences)
- [ ] **High Score Tracking**: Save best score using localStorage
- [ ] **Mobile Optimization**: Touch-friendly controls
- [ ] **Leaderboard**: Compare scores with other players
- [ ] **Dark/Light Mode**: Theme toggle
- [ ] **Accessibility**: Screen reader support and keyboard navigation
- [ ] **Animations**: Enhanced visual effects and transitions
- [ ] **Speed Rounds**: Timed challenges for bonus points

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Feel free to use it for learning and personal projects.

## 👤 Author

**Prathamesh Bhosale**

- GitHub: [@prathameshbhosale01](https://github.com/prathameshbhosale01)
- Project Link: [https://github.com/prathameshbhosale01/simon-says-game](https://github.com/prathameshbhosale01/simon-says-game)

---

## 📝 Resume One-Liner

> Developed an interactive Simon Says memory game using vanilla JavaScript, HTML5, and CSS3, featuring progressive difficulty, responsive design, and deployed on GitHub Pages.

## 🙏 Acknowledgments

- Inspired by the classic Simon electronic game
- Built as a learning project to practice JavaScript fundamentals
- Thanks to the web development community for resources and inspiration

---

**⭐ If you found this project helpful, please consider giving it a star!**
