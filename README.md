# Offline Multiplayer Chess Game

A fully functional **offline multiplayer chess game** built with **React**. Supports all standard chess rules including **check, checkmate, stalemate, castling, en passant, pawn promotion**, and more. The board is **dynamic, interactive, and visually highlighted** for moves and checks.

---

## 🛠 Features

- **Offline Multiplayer:** Two players can play on the same device.  
- **Legal Move Verification:** All moves are validated according to chess rules.  
- **Check & Checkmate Detection:** Alerts when a king is in check or the game ends.  
- **Stalemate Detection:** Automatically detects draw situations.  
- **Pawn Promotion:** Promotes pawns to queen, rook, bishop, or knight.  
- **Castling & En Passant:** Fully implemented special moves.  
- **Dynamic Board:** Board rotates for player perspective, tiles highlight for possible moves, captures, and king in check.  
- **Responsive Design:** Works on desktop and mobile screen sizes.  
- **Interactive UI:** Highlights selected pieces, valid moves, captures, en passant tiles, and king in check.  

---

## 🖥 Screenshots

![Chess Board](./screenshots/board.png)  
![Pawn Promotion](./screenshots/promotion.png)  
![King in Check Highlight](./screenshots/check.png)

*(Add your actual screenshots or GIFs here)*

---

## 🚀 Installation & Usage

1. **Clone the repo**  

git clone <repo-url>
cd chess-game
2. **install dependencies**
npm install
# or
yarn install

4. **Open in Browser**
Visit http://localhost:3000 to play the game.

## 📦 Build for Production
npm run build
# or
yarn build
## 💡 Future Improvements (Not Confirmed yet)

- Undo/Redo moves

- Online multiplayer via WebSockets

- Move history & PGN export

- AI opponent for single-player mode

- Timer / Chess clock support

## ⚡ Tech Stack

- Frontend: React, Tailwind CSS

- State Management: useState / React hooks

- Deployment: Netlify

## 🎮 How to Play

- Select a piece to see valid moves highlighted in green.

- Capture opponent pieces (highlighted in red).

- Special moves like en passant and castling are automatically detected.

- When the king is in check, the tile is highlighted in blue.

- When a pawn reaches the last row, select its promotion piece.

## 📄 License

MIT License © 2025
