class Instructions extends Phaser.Scene {
    constructor() {
        super("Instructions");
    }

    create() {
        this.add.text(100, 200, 'Instructions:', { fontSize: '32px', fill: '#fff', fontStyle: 'bold' });
        this.add.text(100, 250, 'Movement: WASD or arrow keys', { fontSize: '24px', fill: '#fff' });
        this.add.text(100, 300, 'Shooting: Left Mouse Button (can hold down to Fire)', { fontSize: '24px', fill: '#fff' });
        this.add.text(100, 350, 'ESC to pause the game', { fontSize: '24px', fill: '#fff' });

        let goalRect = this.add.rectangle(300, 450, 400, 50, 0x123456);
        goalRect.setStrokeStyle(2, 0xffffff);
        let goalText = this.add.text(100, 400, 'Goal of the game:', { fontSize: '24px', fill: '#fff' });
        Phaser.Display.Align.In.Center(goalText, goalRect);

        this.add.text(100, 500, 'Kill the enemies with your bullets,', { fontSize: '24px', fill: '#fff' });
        this.add.text(100, 550, 'collect EXP that they drop to get stronger.', { fontSize: '24px', fill: '#fff' });
        this.add.text(100, 600, 'Survive the ', { fontSize: '24px', fill: '#fff' });
        this.add.text(270, 600, 'Drhal', { fontSize: '24px', fill: '#fff', fontStyle: 'bold' });
        this.add.text(350, 600, 'as long as you can!', { fontSize: '24px', fill: '#fff' });

        let backRect = this.add.rectangle(150, 700, 100, 50, 0x123456)
            .setInteractive()
            .on('pointerdown', () => this.scene.start('MainMenu'));
        backRect.setStrokeStyle(2, 0xffffff);
        let backButton = this.add.text(100, 700, 'Back', { fontSize: '32px', fill: '#fff' })
        Phaser.Display.Align.In.Center(backButton, backRect);
    }
}