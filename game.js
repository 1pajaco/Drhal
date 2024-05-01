var config = {
    width: 1000,
    height: 900,
    backgroundColor: 0x000000,
    scene: [MainMenu,Scene1,PauseMenu,Death],
    physics: {
      default: "arcade",
      arcade: {
        debug: false
      }
    }
  }
  
  var game = new Phaser.Game(config);
  game.scene.start("MainMenu");

  



  

