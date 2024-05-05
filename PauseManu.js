class PauseMenu extends Phaser.Scene {
    constructor() {
      super("PauseMenu");
    }
  
    create() {
      // Add pause menu elements (background, title, resume button, etc.)
        this.add.rectangle(config.width/2, config.height/2, 400, 300, 0x000000, 0.5);
        this.add.text(config.width/2 - 65, config.height/2 - 100, 'Paused', { fontSize: '32px', fill: '#fff' });
        
        this.add.rectangle(config.width/2 - 5 , (config.height/2) - 15, 150, 50, 0x123456)
            .setInteractive() 
            .on('pointerdown', () => this.resumeGame());
        this.add.text(config.width/2 - 50, config.height/2 - 30, 'Resume', { fontSize: '24px', fill: '#fff' })

        this.add.rectangle(config.width / 2 - 5, config.height / 2 + 50, 150, 50, 0x123456)
            .setInteractive() 
            .on('pointerdown', () => this.mainMenu());
        this.add.text(config.width / 2 - 65, config.height / 2 + 40, 'Main Menu', { fontSize: '24px', fill: '#fff' })

        this.input.keyboard.on('keydown-ESC', this.resumeGame, this);
    }

    mainMenu() {
        this.scene.stop("Scene1");
        this.scene.stop("PauseMenu");
        this.scene.start("MainMenu");
    }

    resumeGame() {
      this.scene.stop("PauseMenu");
      this.scene.resume("Scene1");
    }       
  }