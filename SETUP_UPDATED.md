# The Floor - Updated to Player-Based Setup ✅

Your app has been **completely redesigned** to use a player-based folder structure!

## What Changed

### Old System (❌ No longer used)
```
images/
├── Movies/
├── Sports/
├── Animals/
└── ... (12 category folders)
```

### New System (✅ Current)
```
images/
├── Alice_Movies/         (60 movie images)
├── Bob_Sports/           (60 sports images)
├── Charlie_Animals/      (60 animal images)
├── Diana_Food/           (60 food images)
├── Eve_Geography/        (60 geography images)
├── Frank_Technology/     (60 tech images)
├── Grace_Music/          (60 music images)
├── Henry_History/        (60 history images)
├── Ivy_Art/              (60 art images)
├── Jack_Science/         (60 science images)
├── Kate_Literature/      (60 literature images)
└── Leo_Fashion/          (60 fashion images)
```

## How It Works Now

1. **Each of 12 players has their own folder**
   - Format: `PlayerName_Category`
   - Example: `Alice_Movies`, `Bob_Sports`

2. **Each folder contains 60 image files**
   - Filename = the answer
   - Example: `jaws.jpg`, `titanic.jpg`

3. **During a duel between players**
   - All questions come from the challenged player's folder
   - Only their category is used

## Server Changes

**Old API:** `/api/categories`
**New API:** `/api/players`

The server now:
- Scans for player folders (`PlayerName_Category` format)
- Reads all images from each player's folder
- Requires exactly 12 valid player folders
- Returns all player info and their questions

## Setup Steps

### 1. Create 12 Player Folders

```bash
cd /Users/michaelhettesheimer/Developer/personal/theFloor
mkdir -p images/{Alice_Movies,Bob_Sports,Charlie_Animals,Diana_Food,Eve_Geography,Frank_Technology,Grace_Music,Henry_History,Ivy_Art,Jack_Science,Kate_Literature,Leo_Fashion}
```

### 2. Add 60 Images to Each Folder

For example, add movie images to Alice_Movies:
```
Alice_Movies/
├── jaws.jpg
├── titanic.jpg
├── inception.jpg
└── ... (57 more)
```

### 3. Start the Server

```bash
npm start
```

### 4. Load and Play

- Go to `http://localhost:3001`
- Click "Load Players from Server"
- See all 12 players with their categories
- Click "Start Game"

## Important Notes

⚠️ **Must have exactly 12 player folders** to start the game

⚠️ **Each folder needs at least 1 image** (60+ recommended)

⚠️ **Folder naming is strict:** `PlayerName_Category`
- Use underscore `_` to separate name and category
- No spaces around the underscore

## Testing

You currently have:
- `Alice_Movies/` folder (empty, needs images)

To test the system:
1. Add at least 1 image to `Alice_Movies/`
2. Create the other 11 folders (even if empty for now)
3. Click "Load Players from Server"
4. Should see all 12 players listed

## File Documentation

- **PLAYER_FOLDER_SETUP.md** - Complete setup guide with examples
- **GETTING_STARTED.md** - Quick start instructions
- **README.md** - Overview of all features
- **server.js** - Backend server code (updated)
- **game.js** - Game logic (updated)
- **index.html** - UI (updated)

## Next Steps

1. Read **PLAYER_FOLDER_SETUP.md** for detailed setup instructions
2. Create your 12 player folders with the `PlayerName_Category` format
3. Add 60 images to each folder (named by their answers)
4. Run `npm start`
5. Go to `http://localhost:3001`
6. Click "Load Players from Server"
7. Click "Start Game" and have fun! 🎮

---

This new system is much cleaner and matches how the game is actually played! Each player has their own category with their own images.
