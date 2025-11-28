# The Floor - Family Edition

A web-based game show experience for playing "The Floor" with your family at home.

## Getting Started

### Setup

1. Create 12 player folders in the `images/` directory with this naming format: `PlayerName_Category`
   - Example: `Alice_Movies`, `Bob_Sports`, `Charlie_Animals`
2. Add 60 images to each folder, named by their answer (e.g., `jaws.jpg`, `titanic.jpg`)
3. Run `npm install && npm start`
4. Open `http://localhost:3001` in your browser
5. Click "Load Players from Server" to automatically load all players from the folder structure
6. Start playing!

For detailed folder setup instructions, see [PLAYER_FOLDER_SETUP.md](PLAYER_FOLDER_SETUP.md).

## Gameplay

### Game Flow

1. **Player Selection**: The app randomly selects a challenger
2. **Challenge**: The selected player clicks an adjacent player to challenge
3. **Duel**: The two players go head-to-head answering the challenged player's category:
   - Questions come from the **challenged player's current category**
   - Players alternate turns, each has a 10-second countdown timer
   - Each correct answer or pass moves to the next question
   - Players take turns:
     - **Correct Answer**: Player scores a point, turn passes to opponent
     - **Pass**: Skip the current question, move to next image, timer keeps running
     - **Timeout**: Player's timer runs out - opponent wins the duel
4. **Territory Transfer**: The winner takes the loser's territory (all their squares) and they're eliminated
5. **Category Assignment**:
   - If the **challenger** wins: They keep their original category for future duels
   - If the **challenged** player wins: They assume the challenger's category for future duels
6. **Winner's Choice**: After winning, the winner can either:
   - Challenge another adjacent player (continue playing)
   - Return to the floor (random selector picks next challenger)

### Rules

- **Adjacent Challenge**: Only challenge **adjacent** players (up, down, left, right - no diagonals)
- **Category System**:
  - Duels always use the **challenged player's current category**
  - Categories are tied to players and change hands when they win
  - Each category has 60 different images/answers
- **Timers**: Each player has a 10-second countdown during their turn
- **Turns**:
  - **Correct Answer**: Answer the image correctly to pass the turn to opponent
  - **Pass**: Skip the image without losing your turn, keeps your timer running
  - **Timeout**: When timer hits 0, you lose the duel and are eliminated
- **Elimination**: When you lose a duel, you're eliminated from the game
- **Territory**: Winner gains control of all the loser's squares (shown by color)
- **Board Display**: Each square shows the player controlling it and their current active category
- **Game End**: When only one player remains, they control the entire floor and win the game!

## Features

- **4x3 Game Board**: Perfect grid layout for 12 players
- **Color-Coded Players**: Each player has a unique, easily distinguishable color
- **Territory Tracking**: Visually shows which squares each player controls (merged seamlessly)
- **Category Assignment System**:
  - Categories are dynamically assigned as players win duels
  - Challenger wins = keeps original category
  - Challenged wins = inherits challenger's category
- **Smart Timer System**: 10-second individual countdown timers for each player during duels
- **Visual Feedback**:
  - Rocket emoji (🚀): Identifies the current challenger
  - Cyan border: Available players to challenge
  - Grayed out/eliminated: Players who have been knocked out
- **Board Display**: Each square shows the controlling player's name and their current active category
- **Game State Persistence**: Automatically saves game progress to browser storage (can resume if interrupted)

## Tips for Your Party

- **Prepare Images Beforehand**: Have clear, recognizable images that everyone can identify
- **Keep Answers Simple**: Use single words or short phrases (answers are case-insensitive and trimmed)
- **Image Quality**: High-quality, distinct images make for better gameplay
- **Have a Host**: Someone should monitor the game and verify answers during duels
- **Folder Organization**: Ensure player folder names follow the exact format: `PlayerName_Category`
- **Image Count**: Each player should have around 60 images to prevent running out of questions

## Technical Details

- **Stack**: Pure HTML/CSS/JavaScript (no external dependencies)
- **Setup**: Node.js with Express server for serving files and loading player data
- **Data Loading**: Automatic folder-based player discovery (no manual JSON needed)
- **Storage**: Game state persists in browser localStorage (allows mid-game interruption recovery)
- **Grid**: Currently configured as 4 columns × 3 rows for 12 players

## Files

- `index.html` - Main game interface and structure
- `styles.css` - All styling and responsive design
- `game.js` - Complete game logic, state management, and mechanics
- `server.js` - Express server for API and file serving
- `README.md` - This file
- `PLAYER_FOLDER_SETUP.md` - Detailed folder setup instructions

## Customization

To modify settings, edit `game.js`:
- **Timer Duration**: Look for `timer1: 10` and `timer2: 10` (change 10 to your preferred seconds)
- **Colors**: Modify the `getPlayerColor()` function to use different color schemes
- **Grid Size**: Change the board initialization and corresponding CSS (currently hardcoded for 4x3)

Enjoy your family game night! 🎮
