# The Floor - Getting Started

## Step 1: Start the Server

Open your Terminal and run:

```bash
cd /Users/michaelhettesheimer/Developer/personal/theFloor
npm start
```

You should see:
```
The Floor server running at http://localhost:3001
```

**Keep this terminal window open while playing!**

## Step 2: Open the Game

Open your web browser and go to:
```
http://localhost:3001
```

You should see "The Floor - Family Edition" with three tabs at the top.

## Step 3: Create Player Folders

Create 12 player folders in the images directory. Each folder should be named: **PlayerName_Category**

**Example:**
```
theFloor/images/
├── Alice_Movies/
├── Bob_Sports/
├── Charlie_Animals/
├── Diana_Food/
├── Eve_Geography/
├── Frank_Technology/
├── Grace_Music/
├── Henry_History/
├── Ivy_Art/
├── Jack_Science/
├── Kate_Literature/
└── Leo_Fashion/
```

## Step 4: Add Images to Player Folders

For each player folder, add image files. The **filename is the answer**:

**Example:**
```
images/Alice_Movies/
├── jaws.jpg          → Answer: "jaws"
├── titanic.jpg       → Answer: "titanic"
├── inception.png     → Answer: "inception"
└── avatar.jpg        → Answer: "avatar"
... (56 more movie images)
```

**Important:**
- Filename (without extension) = the answer
- Case-insensitive (jaws.jpg, JAWS.jpg both answer to "jaws")
- Spaces are fine: `mona lisa.jpg` → "mona lisa"
- Aim for 60 images per player (minimum 1, more is better)

## Step 5: Load and Play

1. Go to `http://localhost:3001` in your browser
2. Click "Load Players from Server"
3. You should see all 12 players with their categories and image counts
4. Click "Start Game"
5. Have fun! 🎮

## Example Setup

Here's what a complete setup might look like:

```
images/
├── Alice_Movies/
│   ├── jaws.jpg
│   ├── titanic.jpg
│   ├── inception.jpg
│   ├── avatar.jpg
│   ├── matrix.jpg
│   ├── dark_knight.jpg
│   └── (54 more movies)
│
├── Bob_Sports/
│   ├── basketball.jpg
│   ├── soccer.jpg
│   ├── tennis.jpg
│   ├── baseball.jpg
│   ├── football.jpg
│   ├── hockey.jpg
│   └── (54 more sports)
│
├── Charlie_Animals/
│   ├── tiger.jpg
│   ├── lion.jpg
│   ├── elephant.jpg
│   └── (57 more animals)
│
└── ... (9 more players with 60 images each)
```

## Troubleshooting

### I don't see any players when I click "Load Players from Server"

**Problem:** The images folder is empty or doesn't have player folders

**Solution:**
- Create player folders: `PlayerName_Category` format
- Add at least one image to each player folder
- Refresh your browser (F5)

### The server says "address already in use"

**Problem:** Another app is using port 3001

**Solution:** Either:
1. Close other apps using port 3001
2. Edit `server.js` line 6 and change `3001` to `3002` (or another number)
3. Then run `npm start` again

### I don't see my new images

**Problem:** The server needs to reload

**Solution:**
1. Refresh your browser (F5 or Cmd+R)
2. Or stop and restart the server with `npm start`

### Images won't load during the game

**Problem:** The image path might be wrong

**Solution:** Make sure:
- Images are in the correct folder (e.g., `/images/Movies/`)
- Filename doesn't have extra spaces
- File format is .jpg, .jpeg, .png, .gif, or .webp

## Stopping the Server

When you're done playing, press `Ctrl+C` in the Terminal window where the server is running.

## Questions?

- See `FOLDER_SETUP.md` for more detailed setup information
- See `QUICK_START.md` for game rules
- See `README.md` for all features

Enjoy your family party! 🎉
