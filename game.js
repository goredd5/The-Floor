class TheFloorGame {
    constructor() {
        this.gameBoard = []; // 3 rows x 4 columns grid (12 squares)
        this.gameActive = false;
        this.currentChallenger = null;
        this.currentChallenged = null;
        this.currentDuelState = null;
        this.allPlayers = [];
        this.eliminatedPlayerIds = new Set(); // Track eliminated players
        this.categoryImages = {}; // Store images by category
        this.availableCategories = {}; // Categories loaded from server
        this.init();
    }

    init() {
        this.setupEventListeners();

        // Try to restore saved game state
        const savedGame = this.loadGameState();
        if (savedGame) {
            this.restoreGameState(savedGame);
        } else {
            this.showSetupScreen();
        }
    }

    // Save game state to localStorage
    saveGameState() {
        const gameState = {
            gameBoard: this.gameBoard,
            gameActive: this.gameActive,
            currentChallenger: this.currentChallenger,
            currentChallenged: this.currentChallenged,
            currentDuelState: this.currentDuelState,
            allPlayers: this.allPlayers,
            eliminatedPlayerIds: Array.from(this.eliminatedPlayerIds),
            timestamp: Date.now(),
            savedAt: Date.now()  // Track when the state was saved
        };
        localStorage.setItem('floorGameState', JSON.stringify(gameState));
    }

    // Load game state from localStorage
    loadGameState() {
        const saved = localStorage.getItem('floorGameState');
        if (!saved) return null;

        try {
            return JSON.parse(saved);
        } catch (error) {
            console.error('Error parsing saved game state:', error);
            return null;
        }
    }

    // Restore game state from saved data
    restoreGameState(gameState) {
        this.gameBoard = gameState.gameBoard;
        this.gameActive = gameState.gameActive;
        this.currentDuelState = gameState.currentDuelState;
        this.allPlayers = gameState.allPlayers;
        this.eliminatedPlayerIds = new Set(gameState.eliminatedPlayerIds);

        // Reconstruct currentChallenger with proper player reference
        if (gameState.currentChallenger) {
            const challengerPlayer = this.allPlayers.find(p => p.id === gameState.currentChallenger.playerId);
            this.currentChallenger = {
                row: gameState.currentChallenger.row,
                col: gameState.currentChallenger.col,
                playerId: gameState.currentChallenger.playerId,
                player: challengerPlayer
            };
        }

        // Reconstruct currentChallenged with proper player reference
        if (gameState.currentChallenged) {
            const challengedPlayer = this.allPlayers.find(p => p.id === gameState.currentChallenged.playerId);
            this.currentChallenged = {
                row: gameState.currentChallenged.row,
                col: gameState.currentChallenged.col,
                playerId: gameState.currentChallenged.playerId,
                player: challengedPlayer
            };
        }

        // Show the game screen
        document.getElementById('setupScreen').classList.remove('active');
        document.getElementById('gameScreen').classList.add('active');

        // Restore the game board visually
        this.renderBoard();

        // If in the middle of a duel, restore it but show pause screen
        if (this.currentDuelState && this.currentChallenger && this.currentChallenged) {
            // Ensure timer values are valid numbers
            if (isNaN(this.currentDuelState.timer1)) this.currentDuelState.timer1 = 0;
            if (isNaN(this.currentDuelState.timer2)) this.currentDuelState.timer2 = 0;

            // Show pause screen to let host decide what to do
            this.showPauseScreen();
        } else if (this.currentChallenger) {
            // Show challenger selected state
            this.updateGameStatus(`${this.currentChallenger.player.name} is selected. Click an adjacent player to challenge.`);
            this.renderBoard();
            this.highlightAvailableChallenges(this.currentChallenger.row, this.currentChallenger.col);
        }
    }

    // Clear saved game state
    clearGameState() {
        localStorage.removeItem('floorGameState');
    }

    setupEventListeners() {
        // Folder Structure Tab
        document.getElementById('loadPlayersBtn').addEventListener('click', () => this.loadPlayersFromServer());

        // Game Screen
        document.getElementById('randomizeBtn').addEventListener('click', () => this.selectRandomChallenger());
        document.getElementById('resetGameBtn').addEventListener('click', () => this.resetGame());

        // Duel Controls
        document.getElementById('correctBtn').addEventListener('click', () => this.answerCorrect());
        document.getElementById('passBtn').addEventListener('click', () => this.passQuestion());

        // Pause Screen Controls
        document.getElementById('pauseTimerPlus').addEventListener('click', () => this.adjustPauseTimer(1));
        document.getElementById('pauseTimerMinus').addEventListener('click', () => this.adjustPauseTimer(-1));
        document.getElementById('resumeGameBtn').addEventListener('click', () => this.resumeFromPause());

        // Winner Choice
        document.getElementById('continuePlayBtn').addEventListener('click', () => this.selectContinuePlay());
        document.getElementById('returnToFloorBtn').addEventListener('click', () => this.selectReturnToFloor());
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(tabName + 'Tab').classList.add('active');
        event.target.classList.add('active');
    }

    async loadPlayersFromServer() {
        const loadingEl = document.getElementById('playersLoading');
        const errorEl = document.getElementById('playersError');
        const listEl = document.getElementById('playersList');

        loadingEl.classList.remove('hidden');
        errorEl.classList.add('hidden');
        listEl.innerHTML = '';

        try {
            // Fetch players from server
            const response = await fetch('http://localhost:3001/api/players');
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            const data = await response.json();

            if (!data.players || data.players.length === 0) {
                throw new Error('No players found. Make sure you have player folders in /images/ (e.g., Alice_Movies, Bob_Sports)');
            }

            if (data.players.length < 12) {
                throw new Error(`Only found ${data.players.length} players. You need 12 player folders.`);
            }

            // Use first 12 players
            this.allPlayers = data.players.slice(0, 12).map((player, index) => ({
                id: index + 1,
                name: player.name,
                category: player.category,
                activeCategoryId: index + 1,  // Initially uses their own category
                questions: player.questions.map(q => ({
                    image: q.path,
                    answer: q.answer
                })),
                territory: 1
            }));

            this.displayPlayersReady();
        } catch (error) {
            console.error('Error loading players:', error);
            errorEl.textContent = 'Error loading players: ' + error.message;
            errorEl.classList.remove('hidden');
        } finally {
            loadingEl.classList.add('hidden');
        }
    }

    displayPlayersReady() {
        const listEl = document.getElementById('playersList');
        listEl.innerHTML = '';

        const heading = document.createElement('h3');
        heading.style.marginTop = '20px';
        heading.textContent = 'Players Loaded!';
        listEl.appendChild(heading);

        const playersList = document.createElement('div');
        playersList.className = 'players-grid';

        this.allPlayers.forEach((player, index) => {
            const playerCard = document.createElement('div');
            playerCard.className = 'player-card-info';
            playerCard.innerHTML = `
                <div><strong>${player.name}</strong></div>
                <div style="font-size: 12px; color: #999;">Category: ${player.category}</div>
                <div style="font-size: 12px; color: #667eea;">Images: ${player.questions.length}</div>
            `;
            playersList.appendChild(playerCard);
        });

        listEl.appendChild(playersList);

        const startBtn = document.createElement('button');
        startBtn.className = 'btn btn-primary';
        startBtn.textContent = 'Start Game';
        startBtn.style.marginTop = '20px';
        startBtn.addEventListener('click', () => this.startGame());
        listEl.appendChild(startBtn);
    }

    showSetupScreen() {
        document.getElementById('setupScreen').classList.add('active');
        document.getElementById('gameScreen').classList.remove('active');
    }

    showGameScreen() {
        document.getElementById('setupScreen').classList.remove('active');
        document.getElementById('gameScreen').classList.add('active');
    }

    loadFromJSON() {
        const file = document.getElementById('jsonFile').files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (!data.players || data.players.length === 0) {
                    alert('Invalid JSON: Must contain "players" array');
                    return;
                }
                // Validate structure
                const isValid = data.players.every(p =>
                    p.name && p.category && p.questions && Array.isArray(p.questions) && p.questions.length > 0
                );
                if (!isValid) {
                    alert('Invalid JSON: Each player must have name, category, and questions array');
                    return;
                }
                this.allPlayers = data.players;
                this.startGame();
            } catch (error) {
                alert('Invalid JSON: ' + error.message);
            }
        };
        reader.readAsText(file);
    }

    addPlayerForm() {
        const playersList = document.getElementById('playersList');
        const playerCount = playersList.children.length;

        if (playerCount >= 12) {
            alert('Maximum 12 players for a 4x3 grid');
            return;
        }

        const playerDiv = document.createElement('div');
        playerDiv.className = 'player-input-group';
        playerDiv.innerHTML = `
            <label>Player ${playerCount + 1}</label>
            <input type="text" placeholder="Player name" class="player-name-input">
            <input type="text" placeholder="Category" class="player-category-input">
            <label>Questions (Image/Answer pairs)</label>
            <div class="questions-list"></div>
            <button type="button" class="add-question-btn btn btn-secondary btn-small">+ Add Question</button>
            <button type="button" class="remove-player-btn btn btn-small">Remove Player</button>
        `;

        const questionsList = playerDiv.querySelector('.questions-list');
        const addQuestionBtn = playerDiv.querySelector('.add-question-btn');

        addQuestionBtn.addEventListener('click', () => {
            if (questionsList.children.length >= 60) {
                alert('Maximum 60 questions per player');
                return;
            }
            this.addQuestionInput(questionsList);
        });

        // Remove button
        playerDiv.querySelector('.remove-player-btn').addEventListener('click', () => {
            playerDiv.remove();
            this.updateFormValidation();
        });

        // Add initial question input
        this.addQuestionInput(questionsList);

        playersList.appendChild(playerDiv);
        this.updateFormValidation();
    }

    addQuestionInput(questionsList) {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-input-group';
        questionDiv.innerHTML = `
            <div class="question-input-row">
                <label>Image</label>
                <input type="file" accept="image/*" class="question-image-input">
                <img class="image-preview" style="display: none;">
                <button type="button" class="remove-question-btn btn btn-small">Remove</button>
            </div>
            <label>Answer</label>
            <input type="text" placeholder="Answer" class="question-answer-input">
        `;

        const imageInput = questionDiv.querySelector('.question-image-input');
        const preview = questionDiv.querySelector('.image-preview');
        imageInput.addEventListener('change', (e) => {
            if (e.target.files[0]) {
                const reader = new FileReader();
                reader.onload = (evt) => {
                    preview.src = evt.target.result;
                    preview.style.display = 'block';
                };
                reader.readAsDataURL(e.target.files[0]);
            }
        });

        questionDiv.querySelector('.remove-question-btn').addEventListener('click', () => {
            questionDiv.remove();
        });

        questionsList.appendChild(questionDiv);
    }

    updateFormValidation() {
        const playerCount = document.getElementById('playersList').children.length;
        const allValid = playerCount === 12 && Array.from(document.querySelectorAll('.player-input-group')).every(group => {
            const name = group.querySelector('.player-name-input').value;
            const category = group.querySelector('.player-category-input').value;
            const questions = Array.from(group.querySelectorAll('.question-input-group')).filter(q => {
                const image = q.querySelector('.question-image-input').files.length > 0;
                const answer = q.querySelector('.question-answer-input').value;
                return image && answer;
            });
            return name && category && questions.length > 0;
        });
        document.getElementById('startGameBtn').disabled = !allValid;
        // Enable save button if we have at least one valid player
        const hasAnyValidPlayer = Array.from(document.querySelectorAll('.player-input-group')).some(group => {
            const name = group.querySelector('.player-name-input').value;
            const category = group.querySelector('.player-category-input').value;
            const questions = Array.from(group.querySelectorAll('.question-input-group')).filter(q => {
                const image = q.querySelector('.question-image-input').files.length > 0;
                const answer = q.querySelector('.question-answer-input').value;
                return image && answer;
            });
            return name && category && questions.length > 0;
        });
        document.getElementById('saveGameBtn').disabled = !hasAnyValidPlayer;
    }

    saveGameSetup() {
        const playerInputs = document.querySelectorAll('.player-input-group');
        const playersData = [];
        let loadingCount = 0;
        let totalQuestions = 0;

        playerInputs.forEach((group, playerIndex) => {
            const name = group.querySelector('.player-name-input').value;
            const category = group.querySelector('.player-category-input').value;
            const questionInputs = group.querySelectorAll('.question-input-group');

            if (!name || !category || questionInputs.length === 0) {
                return;
            }

            const questions = [];
            let questionsLoaded = 0;

            questionInputs.forEach((qGroup) => {
                const imageInput = qGroup.querySelector('.question-image-input');
                const answer = qGroup.querySelector('.question-answer-input').value;

                if (!imageInput.files[0] || !answer) {
                    return;
                }

                totalQuestions++;
                const reader = new FileReader();
                reader.onload = (e) => {
                    questions.push({
                        image: e.target.result,
                        answer: answer.toLowerCase().trim()
                    });
                    questionsLoaded++;

                    if (questionsLoaded === questionInputs.length) {
                        playersData.push({
                            id: playerIndex + 1,
                            name: name,
                            category: category,
                            questions: questions
                        });
                        loadingCount++;

                        if (loadingCount === Array.from(playerInputs).filter(g =>
                            g.querySelector('.player-name-input').value &&
                            g.querySelector('.player-category-input').value
                        ).length) {
                            this.downloadJSON(playersData);
                        }
                    }
                };
                reader.readAsDataURL(imageInput.files[0]);
            });
        });
    }

    downloadJSON(playersData) {
        const gameData = { players: playersData };
        const jsonString = JSON.stringify(gameData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `the-floor-setup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        alert('Game setup saved successfully!');
    }

    startGameFromForm() {
        const playerInputs = document.querySelectorAll('.player-input-group');
        this.allPlayers = [];
        let loadingCount = 0;

        playerInputs.forEach((group, playerIndex) => {
            const name = group.querySelector('.player-name-input').value;
            const category = group.querySelector('.player-category-input').value;
            const questionInputs = group.querySelectorAll('.question-input-group');

            if (!name || !category || questionInputs.length === 0) {
                alert('All fields are required');
                return;
            }

            const questions = [];
            let questionsLoaded = 0;

            questionInputs.forEach((qGroup) => {
                const imageInput = qGroup.querySelector('.question-image-input');
                const answer = qGroup.querySelector('.question-answer-input').value;

                if (!imageInput.files[0] || !answer) {
                    return;
                }

                const reader = new FileReader();
                reader.onload = (e) => {
                    questions.push({
                        image: e.target.result,
                        answer: answer.toLowerCase().trim()
                    });
                    questionsLoaded++;

                    if (questionsLoaded === questionInputs.length) {
                        this.allPlayers[playerIndex] = {
                            id: playerIndex + 1,
                            name: name,
                            category: category,
                            questions: questions
                        };
                        loadingCount++;

                        if (loadingCount === playerInputs.length) {
                            this.allPlayers = this.allPlayers.filter(p => p);
                            if (this.allPlayers.length === 12) {
                                this.startGame();
                            }
                        }
                    }
                };
                reader.readAsDataURL(imageInput.files[0]);
            });
        });
    }

    startGame() {
        if (this.allPlayers.length !== 12) {
            alert('Exactly 12 players required');
            return;
        }

        // Initialize game board (3 rows x 4 columns)
        this.gameBoard = [];
        for (let i = 0; i < 3; i++) {
            this.gameBoard[i] = [];
            for (let j = 0; j < 4; j++) {
                const playerIndex = i * 4 + j;
                const originalPlayer = this.allPlayers[playerIndex];
                this.gameBoard[i][j] = {
                    playerId: originalPlayer.id,  // Current controller
                    player: originalPlayer,
                    activeCategoryId: originalPlayer.id,  // Player ID whose category this square uses
                    territory: 1,
                    eliminated: false
                };
            }
        }

        this.gameActive = true;
        this.showGameScreen();
        this.renderBoard();
        this.selectRandomChallenger();
        this.saveGameState();
    }

    renderBoard() {
        const board = document.getElementById('gameBoard');
        board.innerHTML = '';

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                const cell = this.gameBoard[i][j];
                const square = document.createElement('div');
                square.className = 'player-square';
                square.dataset.row = i;
                square.dataset.col = j;

                if (cell.eliminated) {
                    square.classList.add('eliminated');
                } else {
                    square.addEventListener('click', () => this.handleSquareClick(i, j));
                }

                const color = this.getPlayerColor(cell.playerId);
                square.style.background = color;

                // Check if this is the active challenger
                const isActive = this.currentChallenger &&
                    this.currentChallenger.playerId === cell.playerId;
                const nameDisplay = isActive ? `🚀 ${cell.player.name}` : cell.player.name;

                // Get the active category for this square
                const activeCategoryOwner = this.allPlayers.find(p => p.id === cell.activeCategoryId);
                const activeCategory = activeCategoryOwner?.category || cell.player.category;

                square.innerHTML = `
                    <div class="player-name">${nameDisplay}</div>
                    <div class="player-category">${activeCategory}</div>
                `;

                board.appendChild(square);
            }
        }

        // Adjust margins to remove gaps between merged squares
        this.adjustMergedSquareMargins();
    }

    adjustMergedSquareMargins() {
        // Add negative margins between squares that belong to the same player
        const gapSize = 8; // Match the gap in CSS

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                const square = document.querySelector(`[data-row="${i}"][data-col="${j}"]`);
                if (!square) continue;

                const currentPlayerId = this.gameBoard[i][j].playerId;
                let marginTop = 0, marginRight = 0, marginBottom = 0, marginLeft = 0;

                // Check top neighbor
                if (i > 0 && this.gameBoard[i - 1][j].playerId === currentPlayerId) {
                    marginTop = -gapSize;
                }

                // Check right neighbor
                if (j < 3 && this.gameBoard[i][j + 1].playerId === currentPlayerId) {
                    marginRight = -gapSize;
                }

                // Check bottom neighbor
                if (i < 2 && this.gameBoard[i + 1][j].playerId === currentPlayerId) {
                    marginBottom = -gapSize;
                }

                // Check left neighbor
                if (j > 0 && this.gameBoard[i][j - 1].playerId === currentPlayerId) {
                    marginLeft = -gapSize;
                }

                square.style.margin = `${marginTop}px ${marginRight}px ${marginBottom}px ${marginLeft}px`;
            }
        }

        // Update leaderboard after rendering
        this.updateLeaderboard();
    }

    getPlayerColor(playerId) {
        const hue = (playerId * 137.5) % 360;
        return `hsl(${hue}, 70%, 60%)`;
    }

    getAdjacentSquares(row, col) {
        const adjacent = [];
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        directions.forEach(([dRow, dCol]) => {
            const newRow = row + dRow;
            const newCol = col + dCol;
            if (newRow >= 0 && newRow < 3 && newCol >= 0 && newCol < 4) {
                adjacent.push({ row: newRow, col: newCol });
            }
        });

        return adjacent;
    }

    selectRandomChallenger() {
        const activePlayers = this.getActivePlayers();
        if (activePlayers.length < 2) {
            this.endGame();
            return;
        }

        const randomPlayer = activePlayers[Math.floor(Math.random() * activePlayers.length)];
        this.currentChallenger = randomPlayer;

        this.renderBoard();
        this.highlightAvailableChallenges(randomPlayer.row, randomPlayer.col);
        this.updateGameStatus(`${randomPlayer.player.name} is selected. Click an adjacent player to challenge.`);
    }

    getAllAdjacentSquares(playerId) {
        // Find all squares belonging to this player
        const playerSquares = [];
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.gameBoard[i][j].playerId === playerId) {
                    playerSquares.push({ row: i, col: j });
                }
            }
        }

        // Get all adjacent squares to any of the player's squares
        const adjacentSet = new Set();
        playerSquares.forEach(({ row, col }) => {
            const adjacent = this.getAdjacentSquares(row, col);
            adjacent.forEach(({ row: adjRow, col: adjCol }) => {
                // Only add if it belongs to a different player
                if (this.gameBoard[adjRow][adjCol].playerId !== playerId) {
                    adjacentSet.add(`${adjRow},${adjCol}`);
                }
            });
        });

        return Array.from(adjacentSet).map(coords => {
            const [row, col] = coords.split(',').map(Number);
            return { row, col };
        });
    }

    highlightAvailableChallenges(row, col) {
        document.querySelectorAll('.player-square').forEach(sq => {
            sq.classList.remove('selected', 'adjacent', 'non-adjacent');
        });

        // Get all adjacent opponent squares
        const adjacentSquares = this.getAllAdjacentSquares(this.currentChallenger.playerId);
        const adjacentSet = new Set(adjacentSquares.map(a => `${a.row},${a.col}`));

        // Mark all non-adjacent squares
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                const isChallenger = this.gameBoard[i][j].playerId === this.currentChallenger.playerId;
                const isAdjacent = adjacentSet.has(`${i},${j}`);

                if (!isChallenger && !isAdjacent) {
                    const square = document.querySelector(`[data-row="${i}"][data-col="${j}"]`);
                    if (square) {
                        square.classList.add('non-adjacent');
                    }
                }
            }
        }

        // Highlight all adjacent opponent squares with cyan border
        adjacentSquares.forEach(({ row: adjRow, col: adjCol }) => {
            const cell = this.gameBoard[adjRow][adjCol];
            if (!cell.eliminated) {
                const adjSquare = document.querySelector(`[data-row="${adjRow}"][data-col="${adjCol}"]`);
                if (adjSquare) {
                    adjSquare.classList.add('adjacent');
                }
            }
        });
    }

    handleSquareClick(row, col) {
        const cell = this.gameBoard[row][col];

        if (!this.currentChallenger) {
            return;
        }

        // Can't click on own squares
        if (cell.playerId === this.currentChallenger.playerId) {
            return;
        }

        // Check if the clicked square is adjacent to any of the challenger's squares
        const adjacentSquares = this.getAllAdjacentSquares(this.currentChallenger.playerId);
        const isAdjacent = adjacentSquares.some(a => a.row === row && a.col === col);

        if (!isAdjacent || cell.eliminated) {
            return;
        }

        this.startDuel(this.currentChallenger, { row, col, ...this.gameBoard[row][col] });
    }

    startDuel(challenger, challenged) {
        this.currentChallenger = challenger;
        this.currentChallenged = challenged;

        this.currentDuelState = {
            challenger: challenger,
            challenged: challenged,
            timer1: 10,
            timer2: 10,
            activePlayer: 1, // 1 = challenger, 2 = challenged
            questionIndex: 0,
            hintShown: false,
            timerInterval: null
        };

        this.showDuelScreen();
        this.displayQuestion();
        this.startTimer();
        this.saveGameState();
    }

    showDuelScreen() {
        document.getElementById('gameStatus').classList.add('hidden');
        document.getElementById('duelScreen').classList.remove('hidden');

        const challenger = this.currentChallenger?.player;
        const challenged = this.currentChallenged?.player;

        if (!challenger || !challenged) {
            console.error('Missing player data for duel display', { challenger, challenged });
            return;
        }

        // Get the category being played (the challenged player's active category)
        const activeCategoryId = this.currentChallenged.activeCategoryId;
        const categoryOwner = this.allPlayers.find(p => p.id === activeCategoryId);
        const categoryBeingPlayed = categoryOwner?.category || challenged.category;

        document.getElementById('challenger').innerHTML = `
            <div class="player-name-duel">${challenger.name}</div>
        `;

        document.getElementById('challenged').innerHTML = `
            <div class="player-name-duel">${challenged.name}</div>
        `;

        document.getElementById('categoryDisplay').innerHTML = `
            <div class="category-being-played">Playing: ${categoryBeingPlayed}</div>
        `;

        document.getElementById('timer1Name').textContent = challenger.name;
        document.getElementById('timer2Name').textContent = challenged.name;

        // Reset timer displays to initial value and remove expired styling
        const timer1 = document.getElementById('timer1');
        const timer2 = document.getElementById('timer2');
        timer1.textContent = '10';
        timer2.textContent = '10';
        timer1.classList.remove('expired');
        timer2.classList.remove('expired');
        timer1.classList.add('active');
        timer2.classList.remove('active');
    }

    displayQuestion() {
        const duel = this.currentDuelState;
        // Get questions from the challenged player's active category
        const activeCategoryId = this.currentChallenged.activeCategoryId;
        const categoryOwner = this.allPlayers.find(p => p.id === activeCategoryId);
        const categoryQuestions = categoryOwner.questions;

        if (duel.questionIndex >= categoryQuestions.length) {
            duel.questionIndex = 0; // Loop back to first question if needed
        }

        const question = categoryQuestions[duel.questionIndex];
        const questionImage = document.getElementById('questionImage');
        questionImage.src = question.image;
    }

    startTimer() {
        const timerInterval = setInterval(() => {
            if (!this.gameActive || !this.currentDuelState) {
                clearInterval(timerInterval);
                return;
            }

            const duel = this.currentDuelState;
            if (duel.activePlayer === 1) {
                duel.timer1--;
                this.updateTimerDisplay();
                if (duel.timer1 <= 0) {
                    clearInterval(timerInterval);
                    this.duelTimeExpired(1);
                }
            } else {
                duel.timer2--;
                this.updateTimerDisplay();
                if (duel.timer2 <= 0) {
                    clearInterval(timerInterval);
                    this.duelTimeExpired(2);
                }
            }
        }, 1000);

        this.currentDuelState.timerInterval = timerInterval;
    }

    updateTimerDisplay() {
        const duel = this.currentDuelState;
        const timer1El = document.getElementById('timer1');
        const timer2El = document.getElementById('timer2');
        const timerBox1 = timer1El.parentElement;
        const timerBox2 = timer2El.parentElement;

        // Ensure timer values are valid numbers
        if (isNaN(duel.timer1)) duel.timer1 = 0;
        if (isNaN(duel.timer2)) duel.timer2 = 0;

        timer1El.textContent = duel.timer1;
        timer2El.textContent = duel.timer2;

        timerBox1.classList.toggle('active', duel.activePlayer === 1);
        timerBox2.classList.toggle('active', duel.activePlayer === 2);

        if (duel.timer1 <= 0) timer1El.classList.add('expired');
        if (duel.timer2 <= 0) timer2El.classList.add('expired');

        // Save game state on every timer update (with current timers and image index)
        this.saveGameState();
    }

    answerCorrect() {
        // Move to next question for next player
        this.currentDuelState.questionIndex++;
        this.switchTurn();
    }

    passQuestion() {
        // Skip this question but keep current player active
        // Timer keeps running, just show next image
        this.currentDuelState.questionIndex++;
        this.displayQuestion();
    }

    showPauseScreen() {
        // Hide all game screens
        document.getElementById('duelScreen').classList.add('hidden');
        document.getElementById('winnerChoiceScreen').classList.add('hidden');
        document.getElementById('pauseScreen').classList.remove('hidden');

        // Get active player info
        const activePlayer = this.currentDuelState.activePlayer === 1 ? this.currentChallenger : this.currentChallenged;
        const inactivePlayer = this.currentDuelState.activePlayer === 1 ? this.currentChallenged : this.currentChallenger;

        // Display duel info
        const duelInfo = `
            <strong>${this.currentChallenger.player.name}</strong> vs <strong>${this.currentChallenged.player.name}</strong><br>
            Active player: <strong>${activePlayer.player.name}</strong>
        `;
        document.getElementById('pausedDuelInfo').innerHTML = duelInfo;

        // Set pause timer display to active player's timer
        const pauseTimerDisplay = document.getElementById('pauseTimerDisplay');
        const pauseTimerValue = this.currentDuelState.activePlayer === 1
            ? this.currentDuelState.timer1
            : this.currentDuelState.timer2;
        pauseTimerDisplay.textContent = pauseTimerValue;
        this.pauseTimerValue = pauseTimerValue;
    }

    adjustPauseTimer(delta) {
        this.pauseTimerValue = Math.max(0, (this.pauseTimerValue || 10) + delta);
        document.getElementById('pauseTimerDisplay').textContent = this.pauseTimerValue;
    }

    resumeFromPause() {
        // Update the active player's timer with the adjusted value
        if (this.currentDuelState.activePlayer === 1) {
            this.currentDuelState.timer1 = this.pauseTimerValue || 10;
        } else {
            this.currentDuelState.timer2 = this.pauseTimerValue || 10;
        }

        // Save state
        this.saveGameState();

        // Hide pause screen and show duel screen
        document.getElementById('pauseScreen').classList.add('hidden');
        document.getElementById('duelScreen').classList.remove('hidden');

        // Display the duel modal (this also sets up timer displays)
        this.showDuelScreen();

        // Now update timer displays with current values
        this.updateTimerDisplay();

        // Display and start the duel
        this.displayQuestion();
        this.startTimer();
    }

    switchTurn() {
        const duel = this.currentDuelState;
        duel.activePlayer = duel.activePlayer === 1 ? 2 : 1;

        // Swap which timer is active
        this.updateTimerDisplay();

        // Show next question
        this.displayQuestion();
    }

    duelTimeExpired(player) {
        const winner = player === 1 ? this.currentChallenged : this.currentChallenger;
        const loser = player === 1 ? this.currentChallenger : this.currentChallenged;

        this.resolveDuel(winner, loser);
    }

    resolveDuel(winner, loser) {
        // Clear the timer interval
        if (this.currentDuelState && this.currentDuelState.timerInterval) {
            clearInterval(this.currentDuelState.timerInterval);
        }

        // Mark loser as eliminated
        this.eliminatedPlayerIds.add(loser.playerId);

        // Handle category assignment based on who won
        // If challenged wins: they assume the challenger's active category
        if (winner.playerId === this.currentChallenged.playerId) {
            // Challenged won: update their active category to the challenger's category ID
            winner.activeCategoryId = this.currentChallenger.playerId;
        }
        // If challenger wins: they keep their category (no change needed)

        // Update all of winner's squares to reflect their new active category
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.gameBoard[i][j].playerId === winner.playerId) {
                    // Update winner's existing square with their new active category
                    this.gameBoard[i][j].activeCategoryId = winner.activeCategoryId;
                }
            }
        }

        // Find all squares belonging to the loser and transfer them to winner
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.gameBoard[i][j].playerId === loser.playerId) {
                    // Transfer this square to the winner
                    this.gameBoard[i][j] = {
                        playerId: winner.playerId,
                        player: winner.player,
                        activeCategoryId: winner.activeCategoryId,  // Use winner's current active category
                        territory: 1,  // Each square counts as 1
                        eliminated: false
                    };
                    winner.territory += 1;
                }
            }
        }

        // Update winner's territory count in their main square
        this.gameBoard[winner.row][winner.col].territory = winner.territory;

        // Update currentChallenger to the actual winner for next challenge selection
        this.currentChallenger = winner;

        // Clear duel state since the duel is complete
        this.currentDuelState = null;
        this.currentChallenged = null;

        this.hideDuelScreen();
        this.renderBoard();
        this.saveGameState();

        // Winner choice
        this.showWinnerChoice(winner);
    }

    hideDuelScreen() {
        document.getElementById('duelScreen').classList.add('hidden');
        document.getElementById('gameStatus').classList.remove('hidden');
    }

    showWinnerChoice(winner) {
        // Disable all interactivity on the board
        document.querySelectorAll('.player-square').forEach(sq => {
            sq.classList.remove('selected', 'adjacent', 'non-adjacent');
            sq.classList.add('inactive');
        });

        // Check if this is the final winner (only 1 player left)
        const activePlayers = this.getActivePlayers();
        const isFinalWinner = activePlayers.length === 1;

        if (isFinalWinner) {
            // Game is over - show final win message
            this.endGame();
        } else {
            // Game continues - show winner choice screen
            document.getElementById('winnerName').textContent = `${winner.player.name} wins!`;
            document.getElementById('winnerChoiceScreen').classList.remove('hidden');
            document.getElementById('gameStatus').classList.add('hidden');
        }
    }

    selectContinuePlay() {
        document.getElementById('winnerChoiceScreen').classList.add('hidden');
        document.getElementById('gameStatus').classList.remove('hidden');

        // Clear the duel state since the duel is over
        this.currentDuelState = null;
        this.currentChallenged = null;

        // Re-render board to ensure click listeners are attached
        this.renderBoard();

        this.highlightAvailableChallenges(this.currentChallenger.row, this.currentChallenger.col);
        this.updateGameStatus(`${this.currentChallenger.player.name} continues. Click an adjacent player to challenge.`);
        this.saveGameState();
    }

    selectReturnToFloor() {
        document.getElementById('winnerChoiceScreen').classList.add('hidden');
        document.getElementById('gameStatus').classList.remove('hidden');

        // Clear current challenger, duel state, and render board
        this.currentChallenger = null;
        this.currentDuelState = null;
        this.currentChallenged = null;
        this.renderBoard();
        this.updateGameStatus('Click the Randomize button to select a challenger.');
        this.saveGameState();
    }

    updateGameStatus(message) {
        document.getElementById('gameStatus').innerHTML = `<p>${message}</p>`;
    }

    getActivePlayers() {
        const active = [];
        const seenPlayerIds = new Set();

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                const cell = this.gameBoard[i][j];
                // Include if not eliminated and player hasn't been added yet
                if (!this.eliminatedPlayerIds.has(cell.playerId) && !seenPlayerIds.has(cell.playerId)) {
                    active.push({ row: i, col: j, ...cell });
                    seenPlayerIds.add(cell.playerId);
                }
            }
        }
        return active;
    }

    getPlayerSquareCount(playerId) {
        let count = 0;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.gameBoard[i][j].playerId === playerId) {
                    count++;
                }
            }
        }
        return count;
    }

    updateLeaderboard() {
        const leaderboardEl = document.getElementById('leaderboard');
        if (!leaderboardEl) return;

        // Get all players with their square counts
        const playerStats = this.allPlayers.map(player => ({
            player,
            squareCount: this.getPlayerSquareCount(player.id),
            isEliminated: this.eliminatedPlayerIds.has(player.id)
        }));

        // Sort: active players by squareCount DESC then name ASC, eliminated players at bottom
        const activePlayers = playerStats.filter(p => !p.isEliminated).sort((a, b) => {
            if (b.squareCount !== a.squareCount) {
                return b.squareCount - a.squareCount; // DESC by square count
            }
            return a.player.name.localeCompare(b.player.name); // ASC by name
        });

        const eliminatedPlayers = playerStats.filter(p => p.isEliminated).sort((a, b) => {
            return a.player.name.localeCompare(b.player.name); // ASC by name
        });

        const allSorted = [...activePlayers, ...eliminatedPlayers];

        // Render leaderboard
        leaderboardEl.innerHTML = allSorted.map(stat => {
            const baseClass = stat.isEliminated ? 'leaderboard-item eliminated' : 'leaderboard-item active';
            const countDisplay = stat.isEliminated
                ? `<span class="leaderboard-item-badge">ELIMINATED</span>`
                : `<span class="leaderboard-item-count">${stat.squareCount}</span>`;

            return `
                <div class="${baseClass}">
                    <span class="leaderboard-item-name">${stat.player.name}</span>
                    ${countDisplay}
                </div>
            `;
        }).join('');
    }

    endGame() {
        this.gameActive = false;
        const winner = this.getActivePlayers()[0];
        if (winner) {
            this.updateGameStatus(`<h2>${winner.player.name} controls the entire floor and wins the game!</h2>`);
        }
    }

    resetGame() {
        this.gameActive = false;
        this.currentChallenger = null;
        this.currentChallenged = null;
        this.currentDuelState = null;
        this.eliminatedPlayerIds = new Set();  // Clear all eliminated players
        this.clearGameState();  // Clear saved game state
        document.getElementById('gameStatus').classList.remove('hidden');
        document.getElementById('duelScreen').classList.add('hidden');
        document.getElementById('winnerChoiceScreen').classList.add('hidden');
        this.showSetupScreen();
    }
}

// Initialize game when page loads
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new TheFloorGame();
});
