# 🎮 Tic-Tac-Toe Game

A simple and interactive **Tic-Tac-Toe web game** built using **HTML, CSS, and JavaScript**.  
This project demonstrates DOM manipulation, game logic implementation, and responsive UI design.

---

## 🚀 Features

- Two-player gameplay (Player X vs Player O)
- Turn indicator showing the current player's turn
- Automatic winner detection
- Draw detection when the board is full
- Scoreboard to track wins and draws
- Highlighted winning boxes
- Reset game option
- New game button after a winner is declared
- Responsive design

---

## 🛠️ Technologies Used

- **HTML5** – Structure of the game
- **CSS3** – Styling and layout (Flexbox)
- **JavaScript (Vanilla JS)** – Game logic and DOM manipulation

---

## 🎯 How the Game Works

1. The game board consists of **9 boxes arranged in a 3×3 grid**.
2. Players take turns placing their marks:
   - Player **O**
   - Player **X**
3. After every move, the program checks if a player has formed a **winning pattern**.
4. If a winning pattern is detected:
   - The winner is displayed
   - The winning boxes are highlighted
5. If all boxes are filled and no winner is found, the game ends in a **draw**.
6. The **scoreboard updates automatically**.
7. The user can start a new round using:
   - **New Game**
   - **Reset Game**

---

## 🧠 Winning Logic

The game checks for all possible winning patterns:

[0,1,2]
[0,3,6]
[0,4,8]
[1,4,7]
[2,5,8]
[2,4,6]
[3,4,5]
[6,7,8]


Each pattern represents a possible row, column, or diagonal in the Tic-Tac-Toe grid.

---

## 📂 Project Structure
tic-tac-toe
│
├── index.html
├── style.css
├── app.js
└── README.md

---

## ▶️ How to Run the Project

1. Clone the repository:
git clone https://github.com/aamir1-pvt/Tic-Tac_toe.git

2. Open the project folder.

3. Run the project by opening **index.html** in your browser.

---

## 📸 Preview

Simple Tic-Tac-Toe board with:

- turn indicator
- scoreboard
- interactive game grid

---

## 📈 Future Improvements

Possible improvements for future versions:

- AI opponent (play against computer)
- Sound effects
- Dark mode
- Multiplayer online mode
- React version of the game

---

## 👨‍💻 Author

**Aamir Seraj**

GitHub:  
https://github.com/aamir1-pvt

---

⭐ If you like this project, consider giving it a **star** on GitHub!
