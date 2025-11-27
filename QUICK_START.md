# The Floor - Quick Start Guide

## What You Have

A complete web app for playing "The Floor" with 12 family members. No installation needed!

## How to Play

### 1. Open the Game
Simply open `index.html` in your web browser (Chrome, Safari, Firefox, Edge)

### 2. Choose Your Setup Method

#### Option A: Manual Entry (Easiest)
- Click the "Manual Entry" tab
- Click "+ Add Player" 12 times
- For each player, enter:
  - Their name
  - A category they're an expert in (Movies, Sports, Animals, etc.)
  - Click "+ Add Question" to add images for that category (1-60 per player)
    - For each question: upload an image and enter what it shows
- Click "Start Game"

#### Option B: JSON Upload (Faster if Prepared)
- Prepare a JSON file with all 12 players' info
- Upload it in the "Load from JSON" tab
- Game starts immediately

### 3. Play the Game

**Starting a Duel:**
1. A random player is selected
2. Click on an adjacent player (up/down/left/right - not diagonal) to challenge them

**During the Duel:**
- The challenged player's category is used for ALL images in the duel
- Each image is a different question from that category
- Players alternate turns with their own 45-second countdown timer
- On your turn you can:
  - **Submit (Enter)**: Try to answer - if correct, passes turn to opponent
  - **Pass (P)**: Skip this image, timer keeps running, next image appears
  - **Hint (?)**: Reveal the answer (use if truly stuck)
- When a player's time runs out, they lose and are eliminated

**After Winning:**
- Winner chooses: Challenge another player OR Return to floor
- Winner gains the loser's territory

**Game Ends:**
- When only 1 player remains - they control the entire floor!

## Game Board Visual Cues

- **Gold Border** = Selected challenger (can't be clicked)
- **Cyan Border** = Available opponents to challenge
- **Gray/Faded** = Eliminated players
- **Xsq** = Number of squares controlled

## Tips for Success

1. **Clear Images**: Use recognizable images that clearly show the answer
2. **Simple Answers**: Keep answers to 1-2 words (answers are case-insensitive)
3. **Have a Host**: Someone should verify answers are correct before moving on
4. **Mix Categories**: Choose diverse categories so each player is strong in their category
5. **Test First**: Try a quick practice duel to make sure you understand the flow

## Creating Images for Questions

For your family party, you could create images showing:
- **Movies**: A famous movie scene or poster
- **Sports**: A sports moment or equipment
- **Animals**: A clear photo of an animal
- **Food**: A picture of a dish
- **Geography**: A map or landmark
- **Music**: An instrument or famous musician
- **etc.**

## Technical Notes

- Works offline - no internet needed
- All data stays on your computer
- Works on laptops, desktops, and tablets
- Pure web technology - no apps to download

## Troubleshooting

**Image won't show:**
- Make sure the image file is selected when adding the player
- Try a smaller image file
- Supported formats: JPG, PNG, GIF

**Can't challenge a player:**
- You must click an adjacent player (up/down/left/right)
- That player must not be eliminated
- Make sure you're clicking the right border square

**Timer not working:**
- The timer counts down from 45 seconds
- It pauses when it's the other player's turn
- When it hits 0, that player loses the duel

## Have Fun!

This is a great party game. May the best player win and control the floor! 🎮
