class MainMenu extends Phaser.Scene {
    constructor() {
      super("MainMenu");
    }

    create() {
      
        this.add.text(300, 100, 'Drhal', { fontSize: '128px', fill: '#fff' });

        //start
        let startButtonRect = this.add.rectangle(500, 300, 250, 50, 0x123456)
            .setInteractive()
            .on('pointerdown', () => this.startGame());
        startButtonRect.setStrokeStyle(2, 0xffffff);
        let startButton = this.add.text(400, 300, 'Start Game', { fontSize: '32px', fill: '#fff' })

        Phaser.Display.Align.In.Center(startButton, startButtonRect);

        //instructions
          let instructionsRect = this.add.rectangle(500, 350, 250, 50, 0x123456)
          .setInteractive()
          .on('pointerdown', () => this.openInstructions());
          instructionsRect.setStrokeStyle(2, 0xffffff);
          let instructionsButton = this.add.text(400, 350, 'Instructions', { fontSize: '32px', fill: '#fff' })
          Phaser.Display.Align.In.Center(instructionsButton, instructionsRect);

        //options
        let optionsRect = this.add.rectangle(500, 400, 250, 50, 0x123456)
            .setInteractive()
            .on('pointerdown', () => this.openOptions());
        optionsRect.setStrokeStyle(2, 0xffffff);
        let optionsButton = this.add.text(400, 400, 'Options', { fontSize: '32px', fill: '#fff' })
        Phaser.Display.Align.In.Center(optionsButton, optionsRect);
      
        //quit
        let quitRect = this.add.rectangle(500, 500, 250, 50, 0x123456)
            .setInteractive()
            .on('pointerdown', () => this.quit());
        quitRect.setStrokeStyle(2, 0xffffff);
        let quitButton = this.add.text(400, 500, 'Quit', { fontSize: '32px', fill: '#fff' })
        Phaser.Display.Align.In.Center(quitButton, quitRect);
    }

    startGame() {
        this.scene.start('Scene1');
      }
      
    openOptions() {
        this.scene.start('OptionsScene');
      }
      
    quit() {
        this.game.destroy(true);
        window.close();
      }

    openInstructions() {
      this.scene.start('Instructions');
    }
}