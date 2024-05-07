class Powers extends Phaser.Scene {
    constructor() {
        super("Powers");
    }

    create() {
        this.overlay = this.add.rectangle(0, 0, this.sys.game.config.width, this.sys.game.config.height, 0x000000, 0.5);
        this.overlay.setOrigin(0);

        // Define the powers
        const powers = [
            { name: ' Player Speed', apply: this.applySpeedPower },
            // { name: ' Player Damage', apply: this.applyProjectileDamagePower },
            { name: '   Player HP', apply: this.applyHpPower },
            { name: 'Projectile Speed', apply: this.applyProjectileSpeedPower },
            { name: 'Projectile Bounce', apply: this.applyPiercePower }
            //{ name: '   Fire Rate', apply: this.applyFireRatePower } 
        ];

        // Shuffle the powers and take the first two
        const selectedPowers = Phaser.Utils.Array.Shuffle(powers).slice(0, 2);

        // Create the rectangles for the selected powers
        this.powerSquare1 = this.add.rectangle(config.width / 4, config.height / 2, 400, 150, 0x808080);
        this.powerSquare2 = this.add.rectangle(config.width / 2 + config.width / 4, config.height / 2, 400, 150, 0x808080);

        // Assign the powers to the rectangles
        this.assignPowerToRectangle(this.powerSquare1, selectedPowers[0]);
        this.assignPowerToRectangle(this.powerSquare2, selectedPowers[1]);
    }

    assignPowerToRectangle(rectangle, power) {
        this.add.rectangle(rectangle.x, rectangle.y, 290, 50, 0x123456);
        if(power.name === 'Projectile Speed' || power.name === 'Projectile Bounce') {
            this.add.text(rectangle.x - 120, rectangle.y - 10, power.name, { fontSize: '24px', fill: '#FFFFFF' });
        }else{
            this.add.text(rectangle.x - 100, rectangle.y - 10, power.name, { fontSize: '24px', fill: '#FFFFFF' });
        }
        rectangle.setInteractive();
        rectangle.on('pointerdown', power.apply, this);
    }

    applySpeedPower() {
        this.scene.get('Scene1').playerSettings.speed += 10;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }

    applyProjectileDamagePower() {
        this.scene.get('Scene1').playerSettings.projectileDamage += 50;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }

    applyHpPower() {
        this.scene.get('Scene1').playerSettings.playerMaxHP += 2;
        this.scene.get('Scene1').playerSettings.playerHP += 2;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }

    applyProjectileSpeedPower() {
        this.scene.get('Scene1').playerSettings.projectileSpeed += 10;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }

    applyPiercePower() {
        this.scene.get('Scene1').playerSettings.pierce += 1;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }

    // applyFireRatePower() {
    //     this.scene.get('Scene1').fireInterval = Math.max(100, this.scene.get('Scene1').fireInterval - 100);
    //     this.scene.stop("Powers");
    //     this.scene.resume("Scene1");
    //   }
}