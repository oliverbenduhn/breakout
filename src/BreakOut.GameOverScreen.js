/**
 * Breakout Game Over / Highscore Screen
 */
BreakOut.GameOverScreen = function() {
    this.visible = false;
    this.container = null;
    this.inputText = '';
    this.inputIndex = 0;
    this.characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ';
    this.score = 0;
    this.state = 'input'; // 'input' = name eingeben, 'show' = highscores zeigen
};

BreakOut.GameOverScreen.prototype.init = function() {
    this.container = new PIXI.Container();
    this.container.visible = false;
    this.container.x = BreakOut.settings.width / 2;
    this.container.y = BreakOut.settings.height / 2;
    stage.addChild(this.container);
    
    var bg = new PIXI.Graphics();
    bg.beginFill(0x000000, 0.8);
    bg.drawRect(-BreakOut.settings.width/2, -BreakOut.settings.height/2, BreakOut.settings.width, BreakOut.settings.height);
    bg.endFill();
    this.container.addChild(bg);
    
    this.titleText = new PIXI.Text('GAME OVER', {
        font: 'bold 60px Arial',
        fill: 0xff0000,
        align: 'center',
        stroke: 0xffffff,
        strokeThickness: 4
    });
    this.titleText.anchor.x = 0.5;
    this.titleText.anchor.y = 0.5;
    this.titleText.y = -200;
    this.container.addChild(this.titleText);
    
    this.scoreText = new PIXI.Text('Score: 0', {
        font: 'bold 40px Arial',
        fill: 0xffffff,
        align: 'center'
    });
    this.scoreText.anchor.x = 0.5;
    this.scoreText.anchor.y = 0.5;
    this.scoreText.y = -120;
    this.container.addChild(this.scoreText);
    
    this.nameLabel = new PIXI.Text('Enter your name:', {
        font: 'bold 30px Arial',
        fill: 0xffff00,
        align: 'center'
    });
    this.nameLabel.anchor.x = 0.5;
    this.nameLabel.anchor.y = 0.5;
    this.nameLabel.y = -50;
    this.container.addChild(this.nameLabel);
    
    this.nameText = new PIXI.Text('_', {
        font: 'bold 40px Arial',
        fill: 0x00ff00,
        align: 'center'
    });
    this.nameText.anchor.x = 0.5;
    this.nameText.anchor.y = 0.5;
    this.nameText.y = 0;
    this.container.addChild(this.nameText);
    
    this.instructionText = new PIXI.Text('Use LEFT/RIGHT to select, ENTER to confirm', {
        font: '20px Arial',
        fill: 0xaaaaaa,
        align: 'center'
    });
    this.instructionText.anchor.x = 0.5;
    this.instructionText.anchor.y = 0.5;
    this.instructionText.y = 80;
    this.container.addChild(this.instructionText);
    
    this.highscoreTexts = [];
    for (var i = 0; i < 10; i++) {
        var text = new PIXI.Text('', {
            font: '24px Arial',
            fill: 0xffffff,
            align: 'left'
        });
        text.anchor.x = 0.5;
        text.anchor.y = 0.5;
        text.y = 150 + i * 35;
        text.visible = false;
        this.container.addChild(text);
        this.highscoreTexts.push(text);
    }
    
    this.continueText = new PIXI.Text('Press ENTER to play again', {
        font: 'bold 30px Arial',
        fill: 0xffff00,
        align: 'center'
    });
    this.continueText.anchor.x = 0.5;
    this.continueText.anchor.y = 0.5;
    this.continueText.y = 550;
    this.continueText.visible = false;
    this.container.addChild(this.continueText);
    
    document.addEventListener('keydown', this.onKeyDown.bind(this));
};

BreakOut.GameOverScreen.prototype.onKeyDown = function(e) {
    if (!this.visible) return;
    
    if (this.state === 'input') {
        if (e.key === 'ArrowLeft') {
            this.inputIndex = (this.inputIndex - 1 + this.characters.length) % this.characters.length;
            this.updateNameDisplay();
        } else if (e.key === 'ArrowRight') {
            this.inputIndex = (this.inputIndex + 1) % this.characters.length;
            this.updateNameDisplay();
        } else if (e.key === 'ArrowUp') {
            this.inputText += this.characters[this.inputIndex];
            if (this.inputText.length > 15) this.inputText = this.inputText.substring(0, 15);
            this.updateNameDisplay();
        } else if (e.key === 'Enter') {
            this.submitScore();
        }
    } else if (this.state === 'show') {
        if (e.key === 'Enter') {
            location.reload();
        }
    }
};

BreakOut.GameOverScreen.prototype.updateNameDisplay = function() {
    var display = this.inputText;
    if (display.length < 15) {
        display += this.characters[this.inputIndex];
    }
    this.nameText.setText(display + '_');
};

BreakOut.GameOverScreen.prototype.show = function(score) {
    this.score = score;
    this.inputText = '';
    this.inputIndex = 0;
    this.state = 'input';
    this.visible = true;
    this.container.visible = true;
    
    this.scoreText.setText('Score: ' + score);
    this.updateNameDisplay();
    
    this.nameLabel.visible = true;
    this.nameText.visible = true;
    this.instructionText.visible = true;
    this.continueText.visible = false;
    
    for (var i = 0; i < this.highscoreTexts.length; i++) {
        this.highscoreTexts[i].visible = false;
    }
};

BreakOut.GameOverScreen.prototype.submitScore = function() {
    var name = this.inputText || 'Anonymous';
    var self = this;
    saveHighScore(name, this.score, function(highScores) {
        self.showHighScores(highScores);
    });
};

BreakOut.GameOverScreen.prototype.showHighScores = function(highScores) {
    this.state = 'show';
    this.nameLabel.visible = false;
    this.nameText.visible = false;
    this.instructionText.visible = false;
    this.continueText.visible = true;
    
    for (var i = 0; i < 10; i++) {
        if (i < highScores.length) {
            this.highscoreTexts[i].setText((i + 1) + '. ' + highScores[i].name + ': ' + highScores[i].score);
            this.highscoreTexts[i].visible = true;
        } else {
            this.highscoreTexts[i].visible = false;
        }
    }
};
