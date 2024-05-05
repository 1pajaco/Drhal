class Instructions extends Phaser.Scene {
    constructor() {
        super("Instructions");
    }

    create() {
        this.add.text(100, 200, 'Instructions:', { fontSize: '32px', fill: '#fff' });
        this.add.text(100, 250, 'Movement: WASD or arrow keys', { fontSize: '24px', fill: '#fff' });
        this.add.text(100, 300, 'Shooting: Left Mouse Button (can hold down to Fire)', { fontSize: '24px', fill: '#fff' });

        let backRect = this.add.rectangle(150, 400, 100, 50, 0x123456)
            .setInteractive()
            .on('pointerdown', () => this.scene.start('MainMenu'));
        backRect.setStrokeStyle(2, 0xffffff);
        let backButton = this.add.text(100, 400, 'Back', { fontSize: '32px', fill: '#fff' })
        Phaser.Display.Align.In.Center(backButton, backRect);
    }
}