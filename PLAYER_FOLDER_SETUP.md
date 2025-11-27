# The Floor - Player Folder Setup Guide

This guide explains how to set up The Floor with the **player-based folder structure** where each of 12 players has their own category with 60 images.

## Folder Structure Overview

Each player gets their own folder named: **`PlayerName_Category`**

Example:
```
images/
├── Alice_Movies/
│   ├── jaws.jpg
│   ├── titanic.jpg
│   ├── inception.jpg
│   └── (57 more movie images)
│
├── Bob_Sports/
│   ├── basketball.jpg
│   ├── soccer.jpg
│   ├── tennis.jpg
│   └── (57 more sports images)
│
├── Charlie_Animals/
│   ├── tiger.jpg
│   ├── lion.jpg
│   ├── elephant.jpg
│   └── (57 more animal images)
│
└── ... (9 more players with their own categories)
```

## Step-by-Step Setup

### 1. Create Your Folder Structure

Navigate to your The Floor directory and create the `images` folder if it doesn't exist:

```bash
cd /Users/michaelhettesheimer/Developer/personal/theFloor
mkdir -p images
```

### 2. Create Player Folders

Create 12 folders, one for each player. Use this format:
```
PlayerName_Category
```

**Examples:**
- `Alice_Movies`
- `Bob_Sports`
- `Charlie_Animals`
- `Diana_Food`
- `Eve_Geography`
- `Frank_Technology`
- `Grace_Music`
- `Henry_History`
- `Ivy_Art`
- `Jack_Science`
- `Kate_Literature`
- `Leo_Fashion`

**Important:**
- Use underscore `_` to separate name and category
- No spaces around the underscore
- Category is just one word

### 3. Add Images to Each Folder

For **each player folder**, add 60 images. The filename is the answer:

```
Alice_Movies/
├── jaws.jpg           → Answer: "jaws"
├── titanic.jpg        → Answer: "titanic"
├── inception.png      → Answer: "inception"
├── avatar.jpg         → Answer: "avatar"
├── matrix.jpg         → Answer: "matrix"
└── (55 more movies)
```

**Naming Rules:**
- Filename (without extension) = the answer
- Case-insensitive (JAWS.jpg, Jaws.jpg, jaws.jpg all answer to "jaws")
- Spaces are fine: `mona lisa.jpg` → "mona lisa"
- Lowercase recommended for consistency

**Image Formats Supported:**
- .jpg / .jpeg
- .png
- .gif
- .webp

### 4. How It Works During the Game

When Alice and Bob duel:
- The challenge is to **Bob's category** (Sports)
- All images shown come from **Bob_Sports/** folder
- Each image is named after its answer
- Bob's 60 sports images become the question bank for that duel

## Complete Example Setup

Here's what a full setup might look like:

```
images/
│
├── Alice_Movies/
│   ├── jaws.jpg, titanic.jpg, inception.jpg, avatar.jpg, matrix.jpg...
│   └── (60 total)
│
├── Bob_Sports/
│   ├── basketball.jpg, soccer.jpg, tennis.jpg, football.jpg, hockey.jpg...
│   └── (60 total)
│
├── Charlie_Animals/
│   ├── tiger.jpg, lion.jpg, elephant.jpg, giraffe.jpg, zebra.jpg...
│   └── (60 total)
│
├── Diana_Food/
│   ├── pizza.jpg, sushi.jpg, hamburger.jpg, pasta.jpg, tacos.jpg...
│   └── (60 total)
│
├── Eve_Geography/
│   ├── egypt.jpg, paris.jpg, tokyo.jpg, sydney.jpg, newyork.jpg...
│   └── (60 total)
│
├── Frank_Technology/
│   ├── smartphone.jpg, laptop.jpg, tablet.jpg, smartwatch.jpg...
│   └── (60 total)
│
├── Grace_Music/
│   ├── piano.jpg, guitar.jpg, violin.jpg, drums.jpg, trumpet.jpg...
│   └── (60 total)
│
├── Henry_History/
│   ├── napoleon.jpg, cleopatra.jpg, shakespeare.jpg, lincoln.jpg...
│   └── (60 total)
│
├── Ivy_Art/
│   ├── mona_lisa.jpg, starry_night.jpg, david.jpg, persistence_of_memory.jpg...
│   └── (60 total)
│
├── Jack_Science/
│   ├── atom.jpg, molecule.jpg, dna.jpg, telescope.jpg, microscope.jpg...
│   └── (60 total)
│
├── Kate_Literature/
│   ├── hamlet.jpg, pride_and_prejudice.jpg, 1984.jpg, mockingbird.jpg...
│   └── (60 total)
│
└── Leo_Fashion/
    ├── dress.jpg, tuxedo.jpg, sneakers.jpg, handbag.jpg, sunglasses.jpg...
    └── (60 total)
```

## Playing the Game

### 1. Start the Server
```bash
cd /Users/michaelhettesheimer/Developer/personal/theFloor
npm start
```

### 2. Open the Game
Go to: `http://localhost:3001`

### 3. Load Players
- Click "Load Players from Server"
- You should see all 12 players listed with their categories and image counts
- Click "Start Game"

### 4. Play
- Players take turns being randomly selected
- When they challenge someone, all questions come from that person's category folder
- Gameplay proceeds as normal

## Tips & Tricks

### Quick Setup
If you have existing images:

1. **Create player folders first:**
   ```bash
   mkdir -p images/{Alice_Movies,Bob_Sports,Charlie_Animals,...}
   ```

2. **Move images into folders**
   ```bash
   mv ~/Downloads/movies/* images/Alice_Movies/
   mv ~/Downloads/sports/* images/Bob_Sports/
   ```

3. **Rename images to answers** (rename to lowercase, remove spaces as needed)

### Organizing Images

- **Duplicate answers**: If 2 images have the same answer, that's OK - game will accept either one
- **Too many images**: If a folder has more than 60, that's fine - game uses all of them
- **Too few images**: If a folder has less than 10, you'll run out during long duels (add more!)

### Testing

To test with just one player folder before adding all 12:
- Create just 1 player folder (e.g., `Test_Movies` with 5 images)
- Click "Load Players from Server"
- You'll see an error about needing 12 players - that's expected
- Once you have 12 players, it will work

## Troubleshooting

### "No players found" error

**Problem**: Server can't find any player folders

**Solution:**
- Make sure folders are in: `/Users/michaelhettesheimer/Developer/personal/theFloor/images/`
- Make sure folder names follow: `PlayerName_Category`
- Make sure there's an underscore separating name and category
- Refresh the browser after adding folders

### "Only found X players" error

**Problem**: You have fewer than 12 player folders

**Solution:**
- Create more player folders until you have exactly 12
- Each needs the format: `PlayerName_Category`
- Each should have at least 1 image

### Images don't show during game

**Problem**: Folder loads OK but images don't appear in game

**Solution:**
- Check that images are in the correct folder
- Make sure image format is supported (.jpg, .png, .gif, .webp)
- Make sure filenames don't have multiple dots (use `mona_lisa.jpg` not `mona.lisa.jpg`)

### Wrong answers being accepted

**Problem**: Game accepts wrong answers for an image

**Solution:**
- Filename determines the answer (without extension)
- Make sure filename matches the correct answer
- Rename the image file to the correct answer

## File Naming Examples

| File | Answer | Correct? |
|------|--------|----------|
| jaws.jpg | jaws | ✓ |
| JAWS.jpg | jaws | ✓ |
| Jaws.jpg | jaws | ✓ |
| mona lisa.jpg | mona lisa | ✓ |
| mona_lisa.jpg | mona_lisa | ✗ (answer is with underscore) |
| monaLisa.jpg | monalisa | ✗ (answer is all lowercase) |

## Next Steps

1. Create your 12 player folders
2. Add 60+ images to each
3. Start the server with `npm start`
4. Go to `http://localhost:3001`
5. Click "Load Players from Server"
6. Click "Start Game"
7. Have fun! 🎮

---

**Important:** Each player folder must have images for the game to work. The more images (up to 60+), the longer and more challenging the game!
