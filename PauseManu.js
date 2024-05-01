class PauseMenu extends Phaser.Scene {
    constructor() {
      super("PauseMenu");
    }
  
    create() {
      // Add pause menu elements (background, title, resume button, etc.)
        this.add.rectangle(config.width/2, config.height/2, 400, 300, 0xFFFFFF, 0.5);
        this.add.text(config.width/2 - 65, config.height/2 - 100, 'Paused', { fontSize: '32px', fill: '#fff' });
        
        this.add.rectangle(config.width/2 - 5 , (config.height/2) - 15, 150, 50, 0x123456)
            .setInteractive() 
            .on('pointerdown', () => this.resumeGame());
        this.add.text(config.width/2 - 50, config.height/2 - 30, 'Resume', { fontSize: '24px', fill: '#fff' })
            .setInteractive()
            .on('pointerdown', () => this.resumeGame());

        this.input.keyboard.on('keydown-ESC', this.resumeGame, this);
    }

    resumeGame() {
      this.scene.stop("PauseMenu");
      this.scene.resume("Scene1");
    }       
  }