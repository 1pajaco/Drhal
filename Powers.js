class Powers extends Phaser.Scene {
    constructor() {
        super("Powers");
    }

    create() {
        this.overlay = this.add.rectangle(0, 0, this.sys.game.config.width, this.sys.game.config.height, 0x000000, 0.5);
        this.overlay.setOrigin(0);
        
        this.speedPowerSquare = this.add.rectangle(config.width / 4, config.height / 2, 400, 150, 0x808080);
        this.projectileDamagePowerSquare = this.add.rectangle(config.width / 2 + config.width / 4, config.height / 2, 400, 150, 0x808080);
        
        this.add.rectangle(this.speedPowerSquare.x, this.speedPowerSquare.y, 250, 50, 0x123456);
        this.speedPowerText = this.add.text(this.speedPowerSquare.x - 100, this.speedPowerSquare.y - 10, 'Increase Speed', { fontSize: '24px', fill: '#FFFFFF' });
        
        this.add.rectangle(this.projectileDamagePowerSquare.x + 5, this.projectileDamagePowerSquare.y, 250, 50, 0x123456);
        this.projectileDamagePowerText = this.add.text(this.projectileDamagePowerSquare.x - 100, this.projectileDamagePowerSquare.y - 10, 'Increase Damage', { fontSize: '24px', fill: '#FFFFFF' });

        this.speedPowerSquare.setInteractive();
        this.projectileDamagePowerSquare.setInteractive();

        this.speedPowerSquare.on('pointerdown', this.applySpeedPower, this);
        this.projectileDamagePowerSquare.on('pointerdown', this.applyProjectileDamagePower, this);
    }

    applySpeedPower() {
        // Apply speed power
        this.scene.get('Scene1').playerSettings.speed += 10;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }

    applyProjectileDamagePower() {
        // Apply projectile damage power
        this.scene.get('Scene1').playerSettings.projectileDamage += 10;
        this.scene.stop("Powers");
        this.scene.resume("Scene1");
    }
}