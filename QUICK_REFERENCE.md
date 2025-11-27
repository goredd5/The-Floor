# The Floor - Quick Reference Guide

## Folder Structure (Required)

```
images/
├── Alice_Movies/      → Alice's category is Movies
├── Bob_Sports/        → Bob's category is Sports
├── Charlie_Animals/   → Charlie's category is Animals
├── Diana_Food/        → Diana's category is Food
├── Eve_Geography/     → Eve's category is Geography
├── Frank_Technology/  → Frank's category is Technology
├── Grace_Music/       → Grace's category is Music
├── Henry_History/     → Henry's category is History
├── Ivy_Art/           → Ivy's category is Art
├── Jack_Science/      → Jack's category is Science
├── Kate_Literature/   → Kate's category is Literature
└── Leo_Fashion/       → Leo's category is Fashion
```

## Inside Each Player Folder (60 images)

```
Alice_Movies/
├── jaws.jpg           → Answer: "jaws"
├── titanic.jpg        → Answer: "titanic"
├── inception.jpg      → Answer: "inception"
├── avatar.jpg         → Answer: "avatar"
├── matrix.jpg         → Answer: "matrix"
├── dark_knight.jpg    → Answer: "dark_knight"
├── mona_lisa.jpg      → Answer: "mona_lisa"
│
└── (53 more images)
```

## Image Naming Examples

| File | Answer | Valid? |
|------|--------|--------|
| `jaws.jpg` | "jaws" | ✅ |
| `JAWS.jpg` | "jaws" | ✅ (case-insensitive) |
| `Jaws.jpg` | "jaws" | ✅ (case-insensitive) |
| `mona lisa.jpg` | "mona lisa" | ✅ (spaces OK) |
| `mona_lisa.jpg` | "mona_lisa" | ✅ |

## Folder Naming Rules

✅ **CORRECT:**
- `Alice_Movies`
- `Bob_Sports`
- `Name_Category`

❌ **INCORRECT:**
- `Alice-Movies` (use underscore, not dash)
- `Alice Movies` (no spaces)
- `AliceMovies` (must have underscore)
- `Alice_` (must have category)
- `_Movies` (must have name)

## Game Flow

1. **Before Game Starts:**
   - 12 players, each with their own category folder
   - Each folder has 60 images
   - Images named after their answers

2. **During Game:**
   - Random player selected (e.g., Alice)
   - Alice challenges adjacent player (e.g., Bob)
   - Questions come from **Bob's category (Sports)**
   - All 60+ images from Bob_Sports/ are used
   - Bob answers sports images
   - Winner takes loser's territory

3. **After Duel:**
   - Loser eliminated
   - Winner keeps their category
   - Next challenger selected

## Commands

```bash
# Start the server
npm start

# Server will show:
# The Floor server running at http://localhost:3001

# Stop the server
# Press Ctrl+C in the terminal
```

## URL to Access Game

```
http://localhost:3001
```

## Setup Checklist

- [ ] Create 12 player folders with format `PlayerName_Category`
- [ ] Add at least 1 image to each folder
- [ ] Aim for 60+ images per player
- [ ] Image filenames = their answers
- [ ] Run `npm start`
- [ ] Go to `http://localhost:3001`
- [ ] Click "Load Players from Server"
- [ ] Click "Start Game"

## Troubleshooting Quick Links

Problem | Solution
---------|----------
Server won't start | Check port 3001 not in use
Can't load players | Create 12 proper folders
Images not showing | Check folder naming format
Wrong answers accepted | Rename image files to correct answers

## File Reference

| File | Purpose |
|------|---------|
| `PLAYER_FOLDER_SETUP.md` | Complete detailed guide |
| `GETTING_STARTED.md` | Step-by-step for beginners |
| `README.md` | Full feature list |
| `QUICK_REFERENCE.md` | This file! |
| `server.js` | Backend (no changes needed) |
| `game.js` | Game logic (no changes needed) |

---

**Key Point:** Each of the 12 players has ONE folder with ONE category containing 60 images.
When players duel, they use the challenged player's category folder.
