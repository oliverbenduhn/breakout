/**
 * The MIT License (MIT)
 *
 * Copyright (c) 2015 Couchfriends
 * www.couchfriends.com
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */
if (typeof BreakOut == 'undefined') {
    console.warn('This game needs the BreakOut object in order to work.');
}
var renderer, stage, players = [], tmpPlayer = '', mousePos = {
    x: 0,
    y: 0
    }, light = {}, mouseHideTimeOut, sounds = {},
    soundFiles = [],
    menuScreen = new BreakOut.MenuScreen(),
    gameStarted = false,
    gamePaused = false,
    pauseText = null,
    targetPaddleX = 0;

soundFiles.push(
    {
        key: 'background',
        src: 'Prop - Basic Pleasure.mp3',
        volume: .5,
        loop: true,
        autoplay: false
    },
    {
        key: 'coin',
        src: 'sound-effect-coin.wav'
    },
    {
        key: 'pickup',
        src: 'sound-effect-pickup.mp3',
        volume: 2
    },
    {
        key: 'pickup-wrong',
        src: 'sound-effect-pickup-negative.mp3'
    },
    {
        key: 'explosion',
        src: 'sound-effect-explosion.wav',
        volume: .5
    },
    {
        key: 'shoot',
        src: 'sound-effect-shoot.mp3',
        volume: .2
    },
    {
        key: 'next-level',
        src: 'sound-effect-winner.mp3'
    }
);

function hideCursor() {
    document.body.style.cursor = 'url(assets/empty-cursor.png), auto';
}

function showCursor() {
    document.body.style.cursor = 'default';
}

window.onload = init;
function init() {

    // Load sound effects
    for (var i = 0; i < soundFiles.length; i++) {
        var sound = soundFiles[i];
        sounds[sound.key] = new Howl(
            {
                src: BreakOut.settings.assetDir + sound.src,
                autoplay: sound.autoplay || false,
                volume: sound.volume || 1,
                loop: sound.loop || false
            }
        )
    }

    mouseHideTimeOut = setTimeout(hideCursor, 2000);
    var w = Math.max(document.documentElement.clientWidth, window.innerWidth || 800);
    var h = Math.max(document.documentElement.clientHeight, window.innerHeight || 600);
    BreakOut.settings.width = w;
    BreakOut.settings.height = h;

    PIXI.SCALE_MODES.DEFAULT = PIXI.SCALE_MODES.NEAREST;
    renderer = new PIXI.lights.WebGLDeferredRenderer(w, h, {transparent: true});

    stage = new PIXI.Container();
    document.getElementById('game').innerHTML = '';
    document.getElementById('game').appendChild(renderer.view);

    menuScreen.init();
    menuScreen.showStartScreen();
    showCursor();

    BreakOut.init();

    if (BreakOut.settings.singlePlayer == true) {
        var player = BreakOut.addPlayer('player-1');
        tmpPlayer = player.element;
        targetPaddleX = tmpPlayer.object.position.x;
    }

    menuScreen.bringToFront();

    document.body.addEventListener('mousemove', function (e) {
        document.body.style.cursor = 'default';
        clearTimeout(mouseHideTimeOut);
        mouseHideTimeOut = setTimeout(hideCursor, 2000);
        if (tmpPlayer == '') {
            return;
        }
        if (menuScreen.visible) return;
        targetPaddleX = e.clientX;
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });
    document.body.addEventListener('click', function (e) {
        document.body.style.cursor = 'default';
        clearTimeout(mouseHideTimeOut);
        mouseHideTimeOut = setTimeout(hideCursor, 2000);
        if (menuScreen.visible) return;
        if (tmpPlayer != '') {
            tmpPlayer.shoot();
        }
    });
    window.addEventListener('resize', function() {
        var w = Math.max(document.documentElement.clientWidth, window.innerWidth || 800);
        var h = Math.max(document.documentElement.clientHeight, window.innerHeight || 600);
        BreakOut.settings.width = w;
        BreakOut.settings.height = h;
        renderer.resize(w, h);
        if (tmpPlayer && tmpPlayer.object) {
            if (tmpPlayer.object.position.y > h - 100) {
                tmpPlayer.object.position.y = h - 150;
            }
        }
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && gameStarted && !menuScreen.visible) {
            gamePaused = !gamePaused;
            if (gamePaused) {
                if (typeof sounds['background'] != 'undefined') {
                    try { if (sounds['background'].playing()) { sounds['background'].pause(); } } catch(e) {}
                }
                try { menuScreen.saveGame(); } catch(e) {}
                if (!pauseText) {
                    pauseText = new PIXI.Text('PAUSED', {
                        font: 'bold 80px Arial',
                        fill: 0xffffff,
                        stroke: 0x000000,
                        strokeThickness: 6
                    });
                    pauseText.anchor.x = 0.5;
                    pauseText.anchor.y = 0.5;
                    pauseText.position.x = BreakOut.settings.width / 2;
                    pauseText.position.y = BreakOut.settings.height / 2;
                    stage.addChild(pauseText);
                }
                pauseText.visible = true;
            } else {
                if (typeof sounds['background'] != 'undefined') {
                    try { sounds['background'].play(); } catch(e) {}
                }
                if (pauseText) {
                    pauseText.visible = false;
                }
            }
        }
        if ((e.key === 'f' || e.key === 'F') && menuScreen.state !== 'input') {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(function() {});
            } else {
                document.exitFullscreen().catch(function() {});
            }
        }
        if ((e.key === ' ' || e.key === 'Spacebar') && gameStarted && !gamePaused && !menuScreen.visible) {
            e.preventDefault();
            if (tmpPlayer != '') {
                tmpPlayer.shoot();
            }
        }
    });
    requestAnimationFrame(update);
}

function vibrate(team, duration) {
    // Stub for single player - no vibration support
}

var HIGHSCORE_API = 'highscores.php';

function getHighScores(callback) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', HIGHSCORE_API, true);
    xhr.timeout = 3000;
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            try {
                var scores = JSON.parse(xhr.responseText);
                callback(scores);
            } catch(e) {
                callback(getLocalHighScores());
            }
        } else if (xhr.readyState === 4) {
            callback(getLocalHighScores());
        }
    };
    xhr.ontimeout = function() {
        callback(getLocalHighScores());
    };
    xhr.onerror = function() {
        callback(getLocalHighScores());
    };
    xhr.send();
}

function getLocalHighScores() {
    if (!window.localStorage) return [];
    try {
        var data = localStorage.getItem('breakout_highscores');
        return data ? JSON.parse(data) : [];
    } catch(e) {
        return [];
    }
}

function saveLocalHighScores(scores) {
    if (!window.localStorage) return;
    try {
        localStorage.setItem('breakout_highscores', JSON.stringify(scores));
    } catch(e) {}
}

function saveHighScore(name, score, callback) {
    var xhr = new XMLHttpRequest();
    xhr.open('POST', HIGHSCORE_API, true);
    xhr.timeout = 3000;
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            try {
                var scores = JSON.parse(xhr.responseText);
                callback(scores);
            } catch(e) {
                var localScores = addLocalHighScore(name, score);
                callback(localScores);
            }
        } else if (xhr.readyState === 4) {
            var localScores = addLocalHighScore(name, score);
            callback(localScores);
        }
    };
    xhr.ontimeout = function() {
        var localScores = addLocalHighScore(name, score);
        callback(localScores);
    };
    xhr.onerror = function() {
        var localScores = addLocalHighScore(name, score);
        callback(localScores);
    };
    xhr.send(JSON.stringify({name: name, score: score}));
}

function addLocalHighScore(name, score) {
    var scores = getLocalHighScores();
    scores.push({name: name, score: score, date: new Date().toLocaleDateString('de-DE')});
    scores.sort(function(a, b) { return b.score - a.score; });
    scores = scores.slice(0, 10);
    saveLocalHighScores(scores);
    return scores;
}

function onGameOver() {
    gameStarted = false;
    gamePaused = false;
    if (pauseText) {
        pauseText.visible = false;
    }
    if (typeof sounds['background'] != 'undefined') {
        try { if (sounds['background'].playing()) { sounds['background'].stop(); } } catch(e) {}
    }
    var score = BreakOut.score.A;
    var stats = {
        bricksDestroyed: BreakOut.bricksDestroyed,
        maxCombo: BreakOut.comboMax
    };
    setTimeout(function() {
        menuScreen.showGameOver(score, stats);
    }, 800);
}

function update(time) {
    requestAnimationFrame(update);
    if (gameStarted && !gamePaused) {
        BreakOut.update(time);
        if (tmpPlayer && tmpPlayer.object) {
            var diff = targetPaddleX - tmpPlayer.object.position.x;
            tmpPlayer.object.position.x += diff * 0.25;
        }
    }
    renderer.render(stage);
}