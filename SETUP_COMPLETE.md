# The Floor - Setup Complete! ✅

Your server is running and ready to go!

## Current Status

✅ **Server Running** on `http://localhost:3001`
✅ **Folder Structure Created** with 12 category folders
✅ **Sample Images Ready** - You have 2 test images in the Movies folder:
  - `startrek.png` → Answer: "startrek"
  - `starwars.png` → Answer: "starwars"

## How to Test It Now

### 1. Open the Game
Go to: `http://localhost:3001`

### 2. Click "Load Categories from Server"
You should see category cards appearing. Click on "Movies"

### 3. Enter Player Names
Enter any 12 names (or use defaults, change them if you want)

### 4. Start Playing!
The game will load with your test images. Try it out!

## Your Folder Structure

```
/Users/michaelhettesheimer/Developer/personal/theFloor/images/
├── Movies/              (2 test images: startrek.png, starwars.png)
├── Sports/              (empty - add your images here)
├── Animals/             (empty - add your images here)
├── Food/                (empty - add your images here)
├── Geography/           (empty - add your images here)
├── Technology/          (empty - add your images here)
├── Music/               (empty - add your images here)
├── History/             (empty - add your images here)
├── Art/                 (empty - add your images here)
├── Science/             (empty - add your images here)
├── Literature/          (empty - add your images here)
└── Fashion/             (empty - add your images here)
```

## Adding Your Own Images

### Quick Steps:
1. Find or create images for each category
2. Rename each image to its answer (lowercase, no extension in name)
   - Example: `jaws.jpg` for the answer "jaws"
3. Drop the image into the corresponding category folder
4. Refresh the browser - the image will appear!

### Example:
Want to add more movies?

1. Rename images:
   - `movie_poster.jpg` → `jaws.jpg`
   - `another_movie.png` → `titanic.png`

2. Move to Movies folder:
   ```
   images/Movies/
   ├── startrek.png
   ├── starwars.png
   ├── jaws.jpg          ← New image
   └── titanic.png       ← New image
   ```

3. Refresh browser at `http://localhost:3001`

4. Click "Load Categories from Server" → Select "Movies"

5. You should now see 4 images available!

## Important Notes

⚠️ **Keep Terminal Running**: Don't close the terminal window where you ran `npm start`. The server needs to keep running.

⚠️ **Access URL**: Always use `http://localhost:3001` (not `http://localhost:3000`)

⚠️ **Image Names Matter**:
- Filename becomes the answer (minus extension)
- Case doesn't matter (answers are case-insensitive)
- Spaces are fine: `mona lisa.jpg` → answer "mona lisa"

## Next Steps

1. **Add Images to Categories**
   - Pick a category (e.g., Sports, Food, Animals)
   - Find or create 60+ images for that category
   - Name them with their answers
   - Move them to the category folder

2. **Create Your Game Setup**
   - Go to `http://localhost:3001`
   - Click "Load Categories from Server"
   - Select a category with enough images
   - Enter 12 player names
   - Click "Start Game"

3. **Gather Your Family**
   - Get your 12 family members together
   - Make sure they can see the same screen
   - Have fun! 🎮

## Stopping the Server

When you're done playing for the day:

**In the Terminal**, press: `Ctrl+C`

The server will stop. You can start it again anytime with: `npm start`

## Need Help?

- **Troubleshooting**: See `GETTING_STARTED.md`
- **Game Rules**: See `QUICK_START.md`
- **Folder Setup Details**: See `FOLDER_SETUP.md`
- **All Features**: See `README.md`

---

**You're all set!** Go to `http://localhost:3001` and start playing! 🎉
