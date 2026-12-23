// 파도 넘기 — 그림은 전부 아래 코드에서 점으로 찍어 만든다.
const W = 800;
const H = 450;
const SEA_Y = 340;          // 물 위에 선 발 높이
const PX = 3;               // 도트 한 칸 크기
const PLAYER_X = 160;

const GRAVITY = 1700;
const JUMP_SPEED = 620;
const JUMP_BUFFER = 0.12;   // 착지 직전에 누른 것도 받아 준다(초)
const START_SPEED = 250;
const MAX_SPEED = 390;
const SPEED_UP = 3;         // 초마다 빨라지는 정도

const PALETTE = {
    k: '#1b1b2f', w: '#ffffff', s: '#ffc89a', h: '#5a3825', r: '#e8483f',
    y: '#ffd23f', o: '#e8901c', b: '#2f8fd8', d: '#1c5fa8', c: '#8fdcf5', n: '#2b3a67'
};

const ART = {
    surfer: [
        '....hhhh....',
        '...hhhhhh...',
        '...hsssss...',
        '...sskssk...',
        '...ssssss...',
        '....ssss....',
        '..srrrrrrs..',
        '.s.rrrrrr.s.',
        '...rrrrrr...',
        '...nnnnnn...',
        '...nn..nn...',
        '...ss..ss...',
        'wwwwwwwwwwww',
        '.yyyyyyyyyy.'
    ],
    wave: [
        '..........wwwwww........',
        '.......wwwwwwwwwww......',
        '.....wwwccccccccwww.....',
        '....wwccbbbbbbccccww....',
        '...wwcbbbbwwwbbbbccw....',
        '...wcbbbw....wwbbbcc....',
        '..wwcbbw......wbbbbc....',
        '..w.cbbb.......bbbbbc...',
        '....cbbbb.....bbbbbbc...',
        '...cbbbbbbbbbbbbdbbbbc..',
        '...cbbbbbbbbbbbddbbbbc..',
        '..cbbbbbbbbbdddbbbbbbbc.',
        '..cbbbbbbdddbbbbbbbbbbc.',
        '.cbbbbbbbbbbbbbbbbbbbbbc',
        '.cbbdddbbbbbbbbbdddbbbbc',
        'cbbbbbbbbbbbbbbbbbbbbbbc'
    ],
    coin: [
        '..oooooo..',
        '.oyyyyyyo.',
        'oyywwyyyyo',
        'oywyyooyyo',
        'oywyyooyyo',
        'oyyyyooyyo',
        'oyyyyooyyo',
        'oyyyyyyyyo',
        '.oyyyyyyo.',
        '..oooooo..'
    ],
    drop: ['.c.', 'cwc', 'ccc', '.c.'],
    star: ['...w...', '...y...', '..yyy..', 'wyywyyw', '..yyy..', '...y...', '...w...'],
    cloud: [
        '......wwww..........',
        '....wwwwwwww..www...',
        '..wwwwwwwwwwwwwwww..',
        '.wwwwwwwwwwwwwwwwww.',
        'cccccccccccccccccccc'
    ]
};

class WaveScene extends Phaser.Scene {
    constructor() {
        super('wave');
    }

    init(data) {
        this.autoStart = !!data.autoStart;
    }

    create() {
        this.makeTextures();

        this.state = 'ready';
        this.score = 0;
        this.speed = START_SPEED;
        this.y = SEA_Y;
        this.vy = 0;
        this.buffer = 0;
        this.airJump = true;        // 공중에서 한 번 더 뛸 수 있는지
        this.nextWave = 0.6;
        this.time0 = 0;
        this.waves = [];
        this.coins = [];

        this.drawBackground();

        this.player = this.add.image(PLAYER_X, SEA_Y, 'surfer').setOrigin(0.5, 1).setScale(PX).setDepth(5);

        this.splash = this.add.particles(0, 0, 'drop', {
            speed: { min: 80, max: 240 },
            angle: { min: 200, max: 340 },
            gravityY: 700,
            lifespan: 500,
            scale: { start: PX, end: 1 },
            emitting: false
        }).setDepth(6);

        this.sparkle = this.add.particles(0, 0, 'star', {
            speed: { min: 60, max: 180 },
            lifespan: 450,
            scale: { start: PX, end: 0 },
            emitting: false
        }).setDepth(8);

        this.scoreText = this.add.text(W / 2, 24, '점수 0', this.textStyle(32)).setOrigin(0.5, 0).setDepth(10);
        this.hint = this.add.text(W / 2, 140, '화면을 누르거나 스페이스를 누르면 뛰어요', this.textStyle(26))
            .setOrigin(0.5).setDepth(10);

        this.input.on(Phaser.Input.Events.POINTER_DOWN, this.press, this);
        this.input.keyboard.addCapture('SPACE');
        this.input.keyboard.on('keydown-SPACE', (event) => {
            if (event.repeat) return;
            if (this.state === 'over') {
                if (this.canRestart) this.restart();
            } else {
                this.press();
            }
        });

        if (this.autoStart) this.start();
    }

    textStyle(size) {
        return {
            fontFamily: '"Malgun Gothic", "Apple SD Gothic Neo", sans-serif',
            fontSize: size + 'px', fontStyle: 'bold',
            color: '#ffffff', stroke: '#1b1b2f', strokeThickness: 6
        };
    }

    makeTextures() {
        if (this.textures.exists('surfer')) return;

        for (const [key, rows] of Object.entries(ART)) {
            const tex = this.textures.createCanvas(key, rows[0].length, rows.length);
            const ctx = tex.getContext();
            rows.forEach((row, y) => {
                [...row].forEach((ch, x) => {
                    if (ch === '.') return;
                    ctx.fillStyle = PALETTE[ch];
                    ctx.fillRect(x, y, 1, 1);
                });
            });
            tex.refresh();
        }

        // 반복해서 깔 바다 물결
        const sea = this.textures.createCanvas('sea', 32, 32);
        const ctx = sea.getContext();
        ctx.fillStyle = '#2477c2';
        ctx.fillRect(0, 0, 32, 32);
        ctx.fillStyle = '#8fdcf5';
        for (let x = 0; x < 32; x++) ctx.fillRect(x, (x % 16) < 8 ? 0 : 1, 1, 1);
        ctx.fillStyle = '#4aa6e0';
        [[3, 7, 7], [19, 13, 6], [9, 20, 8], [24, 27, 6]].forEach(([x, y, w]) => ctx.fillRect(x, y, w, 1));
        sea.refresh();
    }

    drawBackground() {
        // 화면이 흔들려도 가장자리가 비지 않게 조금 크게 그린다
        const g = this.add.graphics();
        ['#7ecbf2', '#96d6f4', '#b0e1f5', '#ccecf6', '#e8f7f4'].forEach((color, i) => {
            g.fillStyle(Phaser.Display.Color.HexStringToColor(color).color);
            g.fillRect(-40, i === 0 ? -40 : i * 66, W + 80, i === 0 ? 106 : 66);
        });
        g.fillStyle(0xfff3b0);
        g.fillRect(660, 54, 54, 54);
        g.fillRect(669, 45, 36, 72);
        g.fillRect(651, 63, 72, 36);

        this.clouds = [[120, 100], [420, 70], [700, 170]].map(([x, y]) =>
            this.add.image(x, y, 'cloud').setScale(PX * 1.5).setAlpha(0.9));

        this.sea = this.add.tileSprite(W / 2, SEA_Y - 6 + 80, W + 80, 160, 'sea').setDepth(1);
        this.sea.setTileScale(PX);
    }

    press() {
        if (this.state === 'over') return;
        if (this.state === 'ready') this.start();
        this.buffer = JUMP_BUFFER;
        this.tryJump();
    }

    start() {
        this.state = 'play';
        this.hint.setVisible(false);
    }

    tryJump() {
        if (this.buffer <= 0) return;
        const inAir = this.y < SEA_Y;
        if (inAir && !this.airJump) return;
        if (inAir) this.airJump = false;
        this.buffer = 0;
        this.vy = -JUMP_SPEED;
        this.splash.explode(14, PLAYER_X, this.y);
        if (!inAir) this.y -= 0.01;
    }

    spawnWave() {
        const x = W + 60;
        const wave = this.add.image(x, SEA_Y + 6, 'wave').setOrigin(0.5, 1).setScale(PX).setDepth(4);
        this.waves.push(wave);

        // 동전은 파도를 넘는 길 위에 뜬다
        if (Math.random() < 0.8) {
            const coin = this.add.image(x, SEA_Y - Phaser.Math.Between(85, 120), 'coin').setScale(PX).setDepth(7);
            this.coins.push(coin);
        }
    }

    update(_, delta) {
        const dt = Math.min(delta / 1000, 0.05);
        this.time0 += dt;

        if (this.state === 'over') return;

        const scroll = this.state === 'play' ? this.speed : 60;
        this.sea.tilePositionX += scroll * dt / PX;
        this.clouds.forEach((cloud, i) => {
            cloud.x -= (8 + i * 4) * dt;
            if (cloud.x < -60) cloud.x = W + 60;
        });

        if (this.state === 'ready') {
            this.player.y = SEA_Y + Math.round(Math.sin(this.time0 * 4)) * PX;
            return;
        }

        this.speed = Math.min(MAX_SPEED, this.speed + SPEED_UP * dt);

        // 뛰기
        this.buffer -= dt;
        if (this.y < SEA_Y) {
            this.y += this.vy * dt + GRAVITY * dt * dt / 2;
            this.vy += GRAVITY * dt;
            if (this.y >= SEA_Y) {
                this.y = SEA_Y;
                this.vy = 0;
                this.airJump = true;
                this.splash.explode(8, PLAYER_X, SEA_Y);
                this.tryJump();
            }
        }
        this.player.y = this.y;

        this.nextWave -= dt;
        if (this.nextWave <= 0) {
            this.spawnWave();
            this.nextWave = Phaser.Math.FloatBetween(1.25, 2.1);
        }

        for (const coin of this.coins.slice()) {
            coin.x -= this.speed * dt;
            coin.scaleX = PX * Math.max(0.25, Math.abs(Math.cos(this.time0 * 5)));
            if (Math.abs(coin.x - PLAYER_X) < 32 && Math.abs(coin.y - (this.y - 22)) < 36) {
                this.collect(coin);
            } else if (coin.x < -40) {
                this.remove(this.coins, coin);
            }
        }

        for (const wave of this.waves.slice()) {
            wave.x -= this.speed * dt;
            // 보이는 그림보다 판정을 조금 작게 둔다
            if (Math.abs(wave.x - PLAYER_X) < 36 && this.y > SEA_Y - 32) {
                this.gameOver();
                return;
            }
            if (wave.x < -60) this.remove(this.waves, wave);
        }
    }

    remove(list, item) {
        list.splice(list.indexOf(item), 1);
        item.destroy();
    }

    collect(coin) {
        this.sparkle.explode(10, coin.x, coin.y);
        this.remove(this.coins, coin);
        this.score += 1;
        this.scoreText.setText('점수 ' + this.score);
        this.tweens.add({ targets: this.scoreText, scale: 1.3, duration: 80, yoyo: true });
    }

    gameOver() {
        this.state = 'over';
        this.canRestart = false;
        this.cameras.main.shake(300, 0.02);
        this.splash.explode(30, PLAYER_X, this.y - 10);
        this.player.setTint(0x88bbff).setAngle(-70);

        this.time.delayedCall(500, () => {
            this.canRestart = true;
            this.add.text(W / 2, 140, '풍덩! 점수 ' + this.score, this.textStyle(40)).setOrigin(0.5).setDepth(10);

            const button = this.add.rectangle(W / 2, 225, 220, 64, 0xe8483f)
                .setStrokeStyle(6, 0x1b1b2f).setDepth(10)
                .setInteractive({ useHandCursor: true });
            this.add.text(W / 2, 225, '다시 하기', this.textStyle(28)).setOrigin(0.5).setDepth(11);
            button.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, this.restart, this);
        });
    }

    restart() {
        this.scene.restart({ autoStart: true });
    }
}

window.game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: W,
    height: H,
    pixelArt: true,
    backgroundColor: '#0d2238',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [WaveScene]
});
