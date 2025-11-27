# The Floor - Family Edition

A web-based game app for playing "The Floor" with your family at home.

## Getting Started

### Quick Start with Player Folders (Recommended!)

1. Create 12 player folders: `PlayerName_Category` (e.g., `Alice_Movies`, `Bob_Sports`)
2. Add 60 images to each folder, named by their answer (e.g., `jaws.jpg`)
3. Run `npm install && npm start`
4. Click "Load Players from Server" and start playing!

See [PLAYER_FOLDER_SETUP.md](PLAYER_FOLDER_SETUP.md) for detailed instructions.

### Other Setup Methods

1. Open your browser to `http://localhost:3001`
2. Choose your setup method:
   - **Folder Structure** (Recommended): Images organized in category folders
   - **Load from JSON**: Prepare a JSON file with all player data and upload it
   - **Manual Entry**: Add each player's information one by one in the app

## Setup Options

### Option 1: Load from JSON

1. Prepare a JSON file with this structure:
```json
{
  "players": [
    {
      "id": 1,
      "name": "Alice",
      "category": "Movies",
      "questions": [
        {
          "image": "data:image/png;base64,iVBORw0KG...",
          "answer": "jaws"
        },
        {
          "image": "data:image/png;base64,iVBORw0KG...",
          "answer": "titanic"
        }
      ]
    },
    ...
  ]
}
```

2. Each player needs:
   - **name**: Player's name
   - **category**: Their category (e.g., Movies, Sports, Animals)
   - **questions**: Array of 1-60 image/answer pairs
     - Each question has an **image** (base64 encoded) and **answer**

3. Images must be base64 encoded. You can convert images:
   - Online: https://www.base64-image.de/
   - Python script to batch convert multiple images
   - Or upload images one-by-one using the Manual Entry method

4. Upload the JSON file and click "Load Game"

### Option 2: Manual Entry

1. Click "+ Add Player" to add each of your 12 players
2. For each player, enter:
   - **Player name**
   - **Category** they're an expert in (e.g., Movies, Sports, Animals)
   - **Questions**: Click "+ Add Question" for each image/answer pair (up to 60 per player)
     - Upload an image file for each question
     - Enter the answer (what the image depicts)
3. Click "Start Game" when all 12 players are entered with at least one question each
4. Questions can be added/removed before starting the game

## Gameplay

### Game Flow

1. **Player Selection**: The app randomly selects a challenger
2. **Challenge**: The selected player clicks an adjacent player to challenge
3. **Duel**: The two players go head-to-head using the challenged player's category:
   - The challenged player's category is used for all questions
   - 60 questions/images are available per category
   - Players alternate turns, each has 45 seconds on the clock
   - Each question is a new image from the challenged player's category
   - Players take turns:
     - **Correct Answer**: Question is answered correctly, turn passes to other player
     - **Pass**: Skip the current question (timer keeps counting), next image shown
     - **Timeout**: Player's 45-second timer runs out - they lose the duel
4. **Territory**: The winner takes the loser's territory and they're eliminated
5. **Winner's Choice**: The winner can either:
   - Challenge another adjacent player (continue playing)
   - Return to the floor (random selector picks next challenger)

### Rules

- Only challenge **adjacent** players (up, down, left, right - not diagonals)
- Questions use the **challenged player's category**
- Each category has 60 different images/answers to draw from
- Players alternate turns, each with their own 45-second countdown timer
- On your turn:
  - **Submit**: Try to answer the current image (timer pauses for opponent)
  - **Pass**: Skip the image, keep your timer running, move to next image
  - **Hint**: Reveal the answer (for help if truly stuck)
- Correct answers pass the turn to the opponent
- When a player's timer hits 0, they lose the duel and are eliminated
- Winner gains the loser's territory (displayed as "Xsq")
- Game ends when only one player remains - they control the entire floor!

## Features

- **4x3 Game Board**: Customized grid for 12 players
- **Color-Coded Players**: Each player has a unique color
- **Territory Tracking**: Shows how many squares each player controls
- **Timer System**: Individual countdown timers for each player during duels
- **Visual Feedback**:
  - Gold border: Selected challenger
  - Cyan border: Available opponents to challenge
  - Grayed out: Eliminated players
- **Flexible Setup**: Choose between JSON upload or manual form entry

## Tips for Your Party

- **Prepare Images Beforehand**: Have clear images that show what you're asking
- **Keep Answers Simple**: Use single words or short phrases (answers are case-insensitive)
- **Image Quality**: Use clear, recognizable images for better gameplay
- **Have a Host**: Someone should manage the game and verify answers
- **Group Size**: Works perfectly for 12 players, but you can modify the grid size in the code if needed

## Technical Details

- Pure HTML/CSS/JavaScript - no dependencies
- Responsive design works on desktop and tablets
- All data is stored in the browser (no server needed)
- Open `index.html` directly in any modern browser

## Files

- `index.html` - Main game interface
- `styles.css` - Styling and layout
- `game.js` - Game logic and mechanics
- `example_game_data.json` - Example player data format
- `README.md` - This file

## Customization

To modify the grid size or other settings, edit `game.js`:
- Grid size: Look for the `gameBoard` initialization (currently 4x3)
- Timer duration: Change `timer1: 45` and `timer2: 45` to your preferred seconds
- Colors: Modify the `getPlayerColor()` function

Enjoy your family party! 🎮
