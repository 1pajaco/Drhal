var config = {
    width: 1000,
    height: 900,
    backgroundColor: 0x000000,
    scene: [MainMenu,Scene1,PauseMenu,Death,Powers,Instructions],
    physics: {
      default: "arcade",
      arcade: {
        debug: false,
        quadTree: true
      }
    }
  }
  
  var game = new Phaser.Game(config);
  game.scene.start("MainMenu");

  



  

