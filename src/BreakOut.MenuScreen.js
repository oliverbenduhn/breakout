/**
 * Breakout Menu Screen
 */
BreakOut.MenuScreen = function() {
    this.visible = false;
    this.container = null;
    this.score = 0;
    this.state = 'start'; // 'start' = main menu, 'input' = name eingeben, 'show' = highscores zeigen
    this.menuIndex = 0; // 0 = Start, 1 = Highscores
};

BreakOut.MenuScreen.prototype.init = function() {
    this.container = new PIXI.Container();
    this.container.visible = false;
    this.container.x = BreakOut.settings.width / 2;
    this.container.y = BreakOut.settings.height / 2;
    stage.addChild(this.container);
    stage.setChildIndex(this.container, stage.children.length - 1);
    
    var bg = new PIXI.Graphics();
    bg.beginFill(0x000000, 0.9);
    bg.drawRect(-BreakOut.settings.width/2, -BreakOut.settings.height/2, BreakOut.settings.width, BreakOut.settings.height);
    bg.endFill();
    this.container.addChild(bg);
    
    this.titleText = new PIXI.Text('BREAKOUT', {
        font: 'bold 90px Arial',
        fill: 0xff0000,
        align: 'center',
        stroke: 0xffffff,
        strokeThickness: 6
    });
    this.titleText.anchor.x = 0.5;
    this.titleText.anchor.y = 0.5;
    this.titleText.y = -220;
    this.container.addChild(this.titleText);
    
    this.menuTexts = [];
    var menuItems = ['START', 'HIGHSCORES', 'CONTINUE'];
    for (var i = 0; i < menuItems.length; i++) {
        var text = new PIXI.Text(menuItems[i], {
            font: 'bold 50px Arial',
            fill: 0xaaaaaa,
            align: 'center'
        });
        text.anchor.x = 0.5;
        text.anchor.y = 0.5;
        text.y = -50 + i * 80;
        text.visible = true;
        this.container.addChild(text);
        this.menuTexts.push(text);
    }
    this.updateMenuSelection();
    
    this.volumeText = new PIXI.Text('Volume: 50%', {
        font: '20px Arial',
        fill: 0x888888,
        align: 'center'
    });
    this.volumeText.anchor.x = 0.5;
    this.volumeText.anchor.y = 0.5;
    this.volumeText.y = 120;
    this.container.addChild(this.volumeText);
    
    this.instructionText = new PIXI.Text('Click or use UP/DOWN + ENTER', {
        font: '22px Arial',
        fill: 0x888888,
        align: 'center'
    });
    this.instructionText.anchor.x = 0.5;
    this.instructionText.anchor.y = 0.5;
    this.instructionText.y = 150;
    this.container.addChild(this.instructionText);
    
    this.scoreText = new PIXI.Text('Score: 0', {
        font: 'bold 40px Arial',
        fill: 0xffffff,
        align: 'center'
    });
    this.scoreText.anchor.x = 0.5;
    this.scoreText.anchor.y = 0.5;
    this.scoreText.y = -120;
    this.scoreText.visible = false;
    this.container.addChild(this.scoreText);
    
    this.nameLabel = new PIXI.Text('Enter your name:', {
        font: 'bold 30px Arial',
        fill: 0xffff00,
        align: 'center'
    });
    this.nameLabel.anchor.x = 0.5;
    this.nameLabel.anchor.y = 0.5;
    this.nameLabel.y = -50;
    this.nameLabel.visible = false;
    this.container.addChild(this.nameLabel);
    
    this.inputText = '';
    this.nameText = new PIXI.Text('_', {
        font: 'bold 40px Arial',
        fill: 0x00ff00,
        align: 'center'
    });
    this.nameText.anchor.x = 0.5;
    this.nameText.anchor.y = 0.5;
    this.nameText.y = 10;
    this.nameText.visible = false;
    this.container.addChild(this.nameText);
    
    this.instructionInputText = new PIXI.Text('Type your name and press ENTER', {
        font: '20px Arial',
        fill: 0xaaaaaa,
        align: 'center'
    });
    this.instructionInputText.anchor.x = 0.5;
    this.instructionInputText.anchor.y = 0.5;
    this.instructionInputText.y = 80;
    this.instructionInputText.visible = false;
    this.container.addChild(this.instructionInputText);
    
    this.highscoreTitle = new PIXI.Text('HIGHSCORES', {
        font: 'bold 60px Arial',
        fill: 0xffff00,
        align: 'center'
    });
    this.highscoreTitle.anchor.x = 0.5;
    this.highscoreTitle.anchor.y = 0.5;
    this.highscoreTitle.y = -250;
    this.highscoreTitle.visible = false;
    this.container.addChild(this.highscoreTitle);
    
    this.highscoreTexts = [];
    for (var i = 0; i < 10; i++) {
        var text = new PIXI.Text('', {
            font: '28px Arial',
            fill: 0xffffff,
            align: 'left'
        });
        text.anchor.x = 0.5;
        text.anchor.y = 0.5;
        text.y = -180 + i * 40;
        text.visible = false;
        this.container.addChild(text);
        this.highscoreTexts.push(text);
    }
    
    this.backText = new PIXI.Text('Press ENTER or click to go back', {
        font: '22px Arial',
        fill: 0x888888,
        align: 'center'
    });
    this.backText.anchor.x = 0.5;
    this.backText.anchor.y = 0.5;
    this.backText.y = 280;
    this.backText.visible = false;
    this.container.addChild(this.backText);
    
    this.continueText = new PIXI.Text('Press ENTER to play again', {
        font: 'bold 30px Arial',
        fill: 0xffff00,
        align: 'center'
    });
    this.continueText.anchor.x = 0.5;
    this.continueText.anchor.y = 0.5;
    this.continueText.y = 280;
    this.continueText.visible = false;
    this.container.addChild(this.continueText);
    
    this.statsText = new PIXI.Text('', {
        font: '20px Arial',
        fill: 0xaaaaaa,
        align: 'center'
    });
    this.statsText.anchor.x = 0.5;
    this.statsText.anchor.y = 0.5;
    this.statsText.y = 200;
    this.statsText.visible = false;
    this.container.addChild(this.statsText);
    
    this.inputText = '';
    
    document.addEventListener('keydown', this.onKeyDown.bind(this));
    document.addEventListener('click', this.onClick.bind(this));
};

BreakOut.MenuScreen.prototype.adjustVolume = function(delta) {
    if (typeof sounds['background'] == 'undefined') return;
    var currentVol = sounds['background'].volume();
    var newVol = Math.max(0, Math.min(1, currentVol + delta));
    try {
        sounds['background'].volume(newVol);
    } catch(e) {}
    for (var key in sounds) {
        if (key !== 'background' && sounds[key] && typeof sounds[key].volume === 'function') {
            try { sounds[key].volume(newVol); } catch(e) {}
        }
    }
    this.volumeText.text = 'Volume: ' + Math.round(newVol * 100) + '%';
};

BreakOut.MenuScreen.prototype.updateMenuSelection = function() {
    for (var i = 0; i < this.menuTexts.length; i++) {
        if (i === this.menuIndex) {
            this.menuTexts[i].style = {
                font: 'bold 50px Arial',
                fill: 0xffff00,
                align: 'center'
            };
        } else {
            this.menuTexts[i].style = {
                font: 'bold 50px Arial',
                fill: 0xaaaaaa,
                align: 'center'
            };
        }
    }
};

BreakOut.MenuScreen.prototype.onClick = function(e) {
    if (!this.visible) return;
    
    if (this.state === 'start') {
        this.selectMenuItem();
    } else if (this.state === 'input') {
        this.submitScore();
    } else if (this.state === 'show') {
        if (this.score > 0) {
            this.showGameOver(this.score);
        } else {
            this.showStartScreen();
        }
    }
};

BreakOut.MenuScreen.prototype.selectMenuItem = function() {
    if (this.menuIndex === 0) {
        this.startGame();
    } else if (this.menuIndex === 1) {
        this.showHighscoresScreen();
    } else if (this.menuIndex === 2) {
        this.continueGame();
    }
};

BreakOut.MenuScreen.prototype.continueGame = function() {
    if (!window.localStorage) return;
    try {
        var data = localStorage.getItem('breakout_save');
        if (!data) return;
        var save = JSON.parse(data);
        BreakOut.score.A = save.score || 0;
        BreakOut.lives = save.lives || 3;
        BreakOut.currentLevel = save.level || 0;
        BreakOut.comboMax = save.comboMax || 0;
        BreakOut.bricksDestroyed = save.bricksDestroyed || 0;
        BreakOut.clearObjects();
        this.visible = false;
        this.container.visible = false;
        gameStarted = true;
        try { if (typeof sounds['background'] != 'undefined' && !sounds['background'].playing()) { sounds['background'].play(); } } catch(e) {}
        BreakOut.loadLevel();
    } catch(e) {}
};

BreakOut.MenuScreen.prototype.saveGame = function() {
    if (!window.localStorage) return;
    try {
        var save = {
            score: BreakOut.score.A,
            lives: BreakOut.lives,
            level: BreakOut.currentLevel,
            comboMax: BreakOut.comboMax,
            bricksDestroyed: BreakOut.bricksDestroyed
        };
        localStorage.setItem('breakout_save', JSON.stringify(save));
    } catch(e) {}
};

BreakOut.MenuScreen.prototype.onKeyDown = function(e) {
    if (!this.visible) return;
    
    if (this.state === 'start') {
        if (e.key === 'ArrowUp') {
            this.menuIndex = (this.menuIndex - 1 + this.menuTexts.length) % this.menuTexts.length;
            this.updateMenuSelection();
            try { if (typeof sounds['pickup'] != 'undefined') sounds['pickup'].play(); } catch(e) {}
        } else if (e.key === 'ArrowDown') {
            this.menuIndex = (this.menuIndex + 1) % this.menuTexts.length;
            this.updateMenuSelection();
            try { if (typeof sounds['pickup'] != 'undefined') sounds['pickup'].play(); } catch(e) {}
        } else if (e.key === 'Enter') {
            this.selectMenuItem();
        } else if (e.key === 'ArrowLeft') {
            this.adjustVolume(-0.1);
        } else if (e.key === 'ArrowRight') {
            this.adjustVolume(0.1);
        }
    } else if (this.state === 'input') {
        if (e.key === 'Backspace') {
            this.inputText = this.inputText.slice(0, -1);
        } else if (e.key === 'Enter') {
            this.submitScore();
        } else if (e.key.length === 1) {
            this.inputText += e.key.toUpperCase();
            if (this.inputText.length > 15) this.inputText = this.inputText.substring(0, 15);
        }
        this.updateNameDisplay();
    } else if (this.state === 'show') {
        if (e.key === 'Enter') {
            if (this.score > 0) {
                this.showGameOver(this.score);
            } else {
                this.showStartScreen();
            }
        }
    }
};

BreakOut.MenuScreen.prototype.updateNameDisplay = function() {
    var display = this.inputText;
    if (display.length < 15) {
        display += '_';
    }
    this.nameText.text = display;
};

BreakOut.MenuScreen.prototype.bringToFront = function() {
    if (this.container && stage.children.indexOf(this.container) > -1) {
        stage.setChildIndex(this.container, stage.children.length - 1);
    }
};

BreakOut.MenuScreen.prototype.showStartScreen = function() {
    this.state = 'start';
    this.score = 0;
    this.menuIndex = 0;
    this.visible = true;
    this.container.visible = true;
    this.bringToFront();
    
    this.titleText.visible = true;
    for (var i = 0; i < this.menuTexts.length; i++) {
        this.menuTexts[i].visible = true;
    }
    var hasSave = false;
    try { hasSave = !!localStorage.getItem('breakout_save'); } catch(e) {}
    if (this.menuTexts[2]) {
        this.menuTexts[2].visible = hasSave;
    }
    this.updateMenuSelection();
    this.instructionText.visible = true;
    this.instructionText.text = 'Click or use UP/DOWN + ENTER';
    this.volumeText.visible = true;
    try {
        var vol = typeof sounds['background'] != 'undefined' ? sounds['background'].volume() : 0.5;
        this.volumeText.text = 'Volume: ' + Math.round(vol * 100) + '%';
    } catch(e) {
        this.volumeText.text = 'Volume: 50%';
    }
    
    this.scoreText.visible = false;
    this.statsText.visible = false;
    this.nameLabel.visible = false;
    this.nameText.visible = false;
    this.instructionInputText.visible = false;
    this.highscoreTitle.visible = false;
    this.backText.visible = false;
    this.continueText.visible = false;
    
    for (var i = 0; i < this.highscoreTexts.length; i++) {
        this.highscoreTexts[i].visible = false;
    }
};

BreakOut.MenuScreen.prototype.showHighscoresScreen = function() {
    this.state = 'show';
    this.visible = true;
    this.container.visible = true;
    this.bringToFront();
    
    this.titleText.visible = false;
    for (var i = 0; i < this.menuTexts.length; i++) {
        this.menuTexts[i].visible = false;
    }
    this.instructionText.visible = false;
    this.scoreText.visible = false;
    this.statsText.visible = false;
    this.nameLabel.visible = false;
    this.nameText.visible = false;
    this.instructionInputText.visible = false;
    this.volumeText.visible = false;
    
    this.highscoreTitle.visible = true;
    this.backText.visible = true;
    this.continueText.visible = false;
    
    var self = this;
    getHighScores(function(scores) {
        for (var i = 0; i < 10; i++) {
            if (i < scores.length) {
                var dateStr = scores[i].date ? ' (' + scores[i].date + ')' : '';
                self.highscoreTexts[i].text = (i + 1) + '. ' + scores[i].name + ': ' + scores[i].score + dateStr;
                self.highscoreTexts[i].visible = true;
            } else {
                self.highscoreTexts[i].visible = false;
            }
        }
    });
};

BreakOut.MenuScreen.prototype.startGame = function() {
    this.visible = false;
    this.container.visible = false;
    BreakOut.score.A = 0;
    BreakOut.score.B = 0;
    BreakOut.lives = 3;
    BreakOut.currentLevel = 0;
    BreakOut.firstLevelLoaded = false;
    BreakOut.combo = 0;
    BreakOut.comboTimer = 0;
    BreakOut.comboMax = 0;
    BreakOut.bricksDestroyed = 0;
    BreakOut.clearObjects();
    gameStarted = true;
    try {
        if (typeof sounds['background'] != 'undefined' && !sounds['background'].playing()) {
            sounds['background'].play();
        }
    } catch(e) {
        try { sounds['background'].play(); } catch(e2) {}
    }
    BreakOut.loadLevel();
};

BreakOut.MenuScreen.prototype.showGameOver = function(score, stats) {
    this.score = score;
    this.stats = stats || {};
    this.inputText = '';
    this.state = 'input';
    this.visible = true;
    this.container.visible = true;
    this.bringToFront();
    
    this.titleText.text = 'GAME OVER';
    this.titleText.visible = true;
    for (var i = 0; i < this.menuTexts.length; i++) {
        this.menuTexts[i].visible = false;
    }
    this.instructionText.visible = false;
    this.volumeText.visible = false;
    
    this.scoreText.text = 'Score: ' + score;
    this.scoreText.visible = true;
    this.statsText.text = 'Bricks: ' + (this.stats.bricksDestroyed || 0) + ' | Max Combo: ' + (this.stats.maxCombo || 0) + 'x';
    this.statsText.visible = true;
    this.nameLabel.visible = true;
    this.nameText.visible = true;
    this.instructionInputText.visible = true;
    this.highscoreTitle.visible = false;
    this.backText.visible = false;
    this.continueText.visible = false;
    
    for (var i = 0; i < this.highscoreTexts.length; i++) {
        this.highscoreTexts[i].visible = false;
    }
    
    this.updateNameDisplay();
};

BreakOut.MenuScreen.prototype.submitScore = function() {
    var name = this.inputText || 'Anonymous';
    var self = this;
    saveHighScore(name, this.score, function(highScores) {
        self.showHighScoresAfterGame(highScores);
    });
};

BreakOut.MenuScreen.prototype.showHighScoresAfterGame = function(highScores) {
    this.state = 'show';
    this.titleText.text = 'HIGHSCORES';
    this.titleText.visible = true;
    this.scoreText.visible = false;
    this.nameLabel.visible = false;
    this.nameText.visible = false;
    this.instructionInputText.visible = false;
    this.volumeText.visible = false;
    this.continueText.visible = true;
    
    for (var i = 0; i < 10; i++) {
        if (i < highScores.length) {
            var dateStr = highScores[i].date ? ' (' + highScores[i].date + ')' : '';
            this.highscoreTexts[i].text = (i + 1) + '. ' + highScores[i].name + ': ' + highScores[i].score + dateStr;
            this.highscoreTexts[i].visible = true;
        } else {
            this.highscoreTexts[i].visible = false;
        }
    }
};
