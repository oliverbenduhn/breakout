var fs = require('fs');
var path = require('path');
var Terser = require('terser');

var srcFiles = [
    'src/howler.js',
    'src/pixi.js',
    'src/pixi.lights.js',
    'src/lib.js',
    'src/randomcolor.js',
    'src/BreakOut.js',
    'src/BreakOut.Element.js',
    'src/BreakOut.Ball.js',
    'src/BreakOut.BallTrail.js',
    'src/BreakOut.Paddle.js',
    'src/BreakOut.Brick.js',
    'src/BreakOut.BrickDeco.js',
    'src/BreakOut.BrickStone.js',
    'src/BreakOut.BrickFourStones.js',
    'src/BreakOut.BrickColorOrange.js',
    'src/BreakOut.BrickColorRed.js',
    'src/BreakOut.BrickColorPurple.js',
    'src/BreakOut.BrickStar.js',
    'src/BreakOut.BrickFire.js',
    'src/BreakOut.BrickIce.js',
    'src/BreakOut.BrickSand.js',
    'src/BreakOut.Explosion.js',
    'src/BreakOut.Bullet.js',
    'src/BreakOut.Asset.js',
    'src/BreakOut.AssetFire.js',
    'src/BreakOut.AssetBackground.js',
    'src/BreakOut.Bonus.js',
    'src/BreakOut.BonusCoin.js',
    'src/BreakOut.BonusFreeze.js',
    'src/BreakOut.BonusSticky.js',
    'src/BreakOut.BonusFire.js',
    'src/BreakOut.BonusShoot.js',
    'src/BreakOut.BonusHint.js',
    'src/BreakOut.Text.js',
    'src/BreakOut.TextBonus.js',
    'src/BreakOut.TextScore.js',
    'src/BreakOut.EffectPickup.js',
    'src/BreakOut.EffectSparkles.js',
    'src/BreakOut.MenuScreen.js',
    'src/game.js'
];

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function copyFile(src, dest) {
    fs.copyFileSync(src, dest);
    console.log('  copy: ' + src + ' -> ' + dest);
}

function copyDir(srcDir, destDir) {
    ensureDir(destDir);
    var files = fs.readdirSync(srcDir);
    files.forEach(function(file) {
        var srcPath = path.join(srcDir, file);
        var destPath = path.join(destDir, file);
        if (fs.statSync(srcPath).isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            copyFile(srcPath, destPath);
        }
    });
}
console.log('Building Breakout...\n');

async function build() {
    // 1. Concatenate and uglify JS
    console.log('  [JS] Concatenating ' + srcFiles.length + ' files...');
    var concatenated = '';
    srcFiles.forEach(function(file) {
        if (!fs.existsSync(file)) {
            console.error('  ERROR: File not found: ' + file);
            process.exit(1);
        }
        concatenated += fs.readFileSync(file, 'utf8') + '\n';
    });

    console.log('  [JS] Minifying...');
    var result = await Terser.minify(concatenated);
    if (result.error) {
        console.error('  Uglify error: ' + result.error);
        process.exit(1);
    }

    ensureDir('build');
    ensureDir('build/assets');
    fs.writeFileSync('build/game.js', '/**\n * @link www.couchfriends.com\n * @license MIT\n */\n' + result.code);
    console.log('  [JS] Written to build/game.js');

    // 2. Copy static files
    console.log('\n  [COPY] Static files...');
    copyFile('src/index.html', 'build/index.html');
    copyFile('src/highscores.php', 'build/highscores.php');
    copyFile('src/highscores.json', 'build/highscores.json');
    copyDir('src/assets', 'build/assets');

    console.log('\nBuild complete!');
}

build();
