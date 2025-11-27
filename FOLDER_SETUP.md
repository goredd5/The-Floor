# The Floor - Folder Structure Setup Guide

This is the easiest way to set up The Floor game! Instead of manually adding images one by one, you organize your images in folders and the game reads them automatically.

## How It Works

1. **Folder Structure**: Create folders with category names (e.g., Movies, Sports, Animals)
2. **Image Filenames**: The filename (without extension) becomes the answer
   - `jaws.jpg` → Answer is "jaws"
   - `titanic.png` → Answer is "titanic"
3. **Run Server**: Start the Node.js server to serve the images
4. **Setup Game**: Select a category, enter player names, and start playing!

## Folder Structure Setup

### Step 1: Create the Images Directory

Create an `images` folder in the same directory as the game files:

```
theFloor/
├── index.html
├── styles.css
├── game.js
├── server.js
├── package.json
└── images/
    ├── Movies/
    ├── Sports/
    ├── Animals/
    ├── Food/
    └── ...other categories...
```

### Step 2: Add Images to Categories

For each category folder, add your images. The filename becomes the answer:

```
images/
├── Movies/
│   ├── jaws.jpg
│   ├── titanic.png
│   ├── inception.jpg
│   └── avatar.jpg
│
├── Sports/
│   ├── basketball.jpg
│   ├── soccer.png
│   ├── tennis.jpg
│   └── baseball.jpg
│
├── Animals/
│   ├── tiger.jpg
│   ├── lion.png
│   ├── elephant.jpg
│   └── giraffe.jpg
│
└── Food/
    ├── pizza.jpg
    ├── sushi.png
    ├── hamburger.jpg
    └── pasta.jpg
```

### Step 3: Start the Server

1. Open Terminal/Command Prompt
2. Navigate to the theFloor directory:
   ```bash
   cd /path/to/theFloor
   ```

3. Install dependencies (first time only):
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Open your browser to:
   ```
   http://localhost:3000
   ```

## Game Setup

Once the server is running:

1. Click "Folder Structure" tab (default selected)
2. Click "Load Categories from Server"
3. You'll see all available categories with image counts
4. Click a category to assign players
5. Enter names for all 12 players
6. Click "Start Game"

## Tips & Tricks

### Image Organization

- **Case-Insensitive**: "Jaws.jpg" and "jaws.jpg" both answer to "jaws"
- **Trimmed**: "  jaws  .jpg" answers to "jaws" (spaces trimmed)
- **Multiple Words**: "mona lisa.jpg" is a valid answer "mona lisa"
- **Special Characters**: Avoid special characters in filenames

### Image Formats Supported

- `.jpg` / `.jpeg`
- `.png`
- `.gif`
- `.webp`

### Category Names

- Category folder names are used as-is (e.g., "Movies", "Sports")
- Avoid special characters in folder names
- Spaces in folder names are fine

### Image Count

- Minimum: 1 image per category
- Maximum: No limit (but 60+ is ideal for longer games)
- The server shows how many images are in each category

## Troubleshooting

### "No categories found" error

**Problem**: Server is running but no categories appear

**Solutions**:
- Check that the `images` folder exists in the theFloor directory
- Make sure you have category folders inside `images/`
- Make sure those folders contain image files
- Restart the server after adding new categories

### Server won't start

**Problem**: `npm start` gives an error

**Solutions**:
1. Make sure Node.js is installed:
   ```bash
   node --version
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Check if port 3000 is in use:
   - Try `npm start` on a different port by editing `server.js` line 5

### Images not showing in game

**Problem**: Categories load but images don't appear during game

**Solutions**:
- Check that image filenames have no spaces at start/end
- Use lowercase for filenames (or they'll match case-insensitive answers)
- Make sure images are in the correct category folder

### Port 3000 already in use

**Problem**: "Address already in use"

**Solutions**:
1. Kill the process using port 3000
2. Or change the port in `server.js`:
   ```javascript
   const PORT = 3001; // Change from 3000
   ```

## Example Setup

Here's a complete example:

```
images/
├── Movies/
│   ├── jaws.jpg
│   ├── titanic.jpg
│   ├── inception.jpg
│   ├── avatar.jpg
│   └── (56 more movie images)
│
├── Sports/
│   ├── basketball.jpg
│   ├── soccer.jpg
│   ├── tennis.jpg
│   ├── baseball.jpg
│   └── (56 more sports images)
│
├── Geography/
│   ├── egypt.jpg
│   ├── paris.jpg
│   ├── tokyo.jpg
│   ├── sydney.jpg
│   └── (56 more geography images)
│
└── ... (10 more categories for 12 players)
```

Game Setup:
1. Click "Load Categories from Server"
2. Click "Movies"
3. Enter 12 player names
4. Click "Start Game"

All 12 players now have the Movies category with 60+ questions!

## Quick Start Commands

```bash
# Navigate to game folder
cd theFloor

# Install dependencies (first time only)
npm install

# Start the server
npm start

# Open browser
open http://localhost:3000
# or visit http://localhost:3000 manually
```

That's it! Your family party is ready to go! 🎮
