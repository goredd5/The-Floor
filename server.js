const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const IMAGES_DIR = path.join(__dirname, 'images');

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

// API endpoint to get all players and their categories
app.get('/api/players', (req, res) => {
    try {
        // Check if images directory exists
        if (!fs.existsSync(IMAGES_DIR)) {
            return res.json({ players: [] });
        }

        const players = [];
        const files = fs.readdirSync(IMAGES_DIR);

        files.forEach(file => {
            const fullPath = path.join(IMAGES_DIR, file);
            const stat = fs.statSync(fullPath);

            // Only process directories (player folders)
            if (stat.isDirectory()) {
                // Parse folder name: "PlayerName_Category" or "Player1_Movies"
                // Split on first underscore only to support multi-word categories
                const underscoreIndex = file.indexOf('_');
                if (underscoreIndex !== -1) {
                    const playerName = file.substring(0, underscoreIndex);
                    const categoryName = file.substring(underscoreIndex + 1);

                    // Get all images in this player's folder
                    const imageFiles = fs.readdirSync(fullPath)
                        .filter(f => {
                            const ext = path.extname(f).toLowerCase();
                            return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
                        })
                        .sort();

                    const questions = imageFiles.map(imgFile => ({
                        filename: imgFile,
                        answer: path.basename(imgFile, path.extname(imgFile)).toLowerCase(),
                        path: `/images/${file}/${imgFile}`
                    }));

                    players.push({
                        name: playerName,
                        category: categoryName,
                        imageCount: questions.length,
                        questions: questions
                    });
                }
            }
        });

        // Sort players by name
        players.sort((a, b) => a.name.localeCompare(b.name));

        res.json({ players });
    } catch (error) {
        console.error('Error reading players:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`The Floor server running at http://localhost:${PORT}`);
    console.log(`\nPlace image folders in: ${IMAGES_DIR}`);
    console.log(`\nExample folder structure (each player gets their own folder):`);
    console.log(`  images/`);
    console.log(`    Alice_Movies/`);
    console.log(`      jaws.jpg`);
    console.log(`      titanic.png`);
    console.log(`      (58 more movie images)`);
    console.log(`    Bob_Sports/`);
    console.log(`      basketball.jpg`);
    console.log(`      soccer.jpg`);
    console.log(`      (58 more sports images)`);
    console.log(`    Charlie_Animals/`);
    console.log(`      tiger.jpg`);
    console.log(`      lion.png`);
    console.log(`      (58 more animal images)`);
    console.log(`    ... (9 more players with their categories)`);
});
