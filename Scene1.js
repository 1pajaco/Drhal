class Scene1 extends Phaser.Scene {
  constructor() {
    super("Scene1");
  }

  preload() {
    this.load.image("sprt", "img/ghost.png");
    this.load.image("projectile", "img/projectile.png");
    this.load.image("slime", "img/slime.png");
  }

  create() {
    // Global variables
    this.player;
    this.playerSettings = {
      playerStartY: this.game.config.height / 2,
      playerStartX: this.game.config.width / 2,
      playerHP: 1,
      isInv: false,
      invDuration: 1301,
      invTimer: 0,
      projectileDamage: 50,
      expCount: 0
    };
    this.playerHP;
    this.keys = this.input.keyboard.addKeys("W,A,S,D");;

    this.stageT;
    this.scoreT;
    this.actScore = 0;
    this.score = 0;

    this.angle;
    this.projectile = false;

    this.exp;
    this.expT;
    this.exps = this.physics.add.group();

    this.sprt;
    this.bigsprt;
    this.numSprt = 0;
    this.sprts = this.physics.add.group();

    // Stage and score display
    this.stageT = this.add.text(20, 40, 'Stage', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.scoreT = this.add.text(20, 70, 'Score', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.playerHP = this.add.text(800, 60, 'HP', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.expT = this.add.text(20, 100, 'EXP', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.input.on('pointerdown', (pointer) => {
      if (pointer.leftButtonDown()) {
        this.createProjectile(this.player.x, this.player.y);
      }
    }, this);

    //pause
    this.input.keyboard.on('keydown-ESC', this.togglePause, this);

    // Create player
    this.player = this.physics.add.sprite(this.playerSettings.playerStartX, this.playerSettings.playerStartY, "temp");
    this.player.displayWidth = 50;
    this.player.displayHeight = 50;
    this.player.setCollideWorldBounds(true);
  }

  togglePause() {
    if (this.scene.isActive('PauseMenu')) {
      this.scene.stop('PauseMenu');
      this.scene.resume('Scene1');
    } else {
      this.scene.pause('Scene1');
      this.scene.launch('PauseMenu');
    }
  }

  // Send projectile to mouse click
  createProjectile(x, y) {
    this.projectile = this.physics.add.sprite(x, y, 'projectile');
    this.projectile.displayHeight = 20;
    this.projectile.displayWidth = 20;
    // Turn on wall collision checking for your sprite
    this.projectile.setCollideWorldBounds(true);
    this.projectile.body.onWorldBounds = true;

    this.projectile.body.world.on('worldbounds', function(body) {
      if (body.gameObject === this) {
        this.setActive(false);
        this.setVisible(false);
      }
    }, this.projectile);

    this.angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, this.input.x, this.input.y);
    this.physics.moveTo(this.projectile, this.input.x, this.input.y, 500);
  }

  // Destroy the sprite and projectile upon collision with the projectile
  projectileSpriteCollision(projectile, sprt) {
    projectile.destroy();

    sprt.health -= this.playerSettings.projectileDamage; 
    if (sprt.health <= 0) {
      this.exp = this.physics.add.sprite(sprt.x, sprt.y, 'exp', 0);
      this.exps.add(this.exp);

      sprt.destroy();
      this.score++;
      this.actScore += 100;
    }
  }

  //player invulnarbility and damage
  playerSpriteCollision(player, sprt) {
    if (!this.playerSettings.isInv && this.playerSettings.playerHP > 0) {
      this.playerSettings.playerHP--;
      this.playerSettings.isInv = true;
      this.playerSettings.invTimer = this.time.now + this.playerSettings.invDuration;
    }
  }

  playerExpCollision(player, exp){
    this.playerSettings.expCount++;
    exp.destroy();
  }

  // Set random position for sprt
  randomPozSprt() {
    let st = Math.floor(Math.random() * 4) + 1;

    switch (st) {
      case 1:
        this.sprt.setRandomPosition(0, 0, 0, this.game.config.height);
        break;
      case 2:
        this.sprt.setRandomPosition(0, 0, this.game.config.width, 0);
        break;
      case 3:
        this.sprt.setRandomPosition(1000, 0, this.game.config.width, this.game.config.height);
        break;
      case 4:
        this.sprt.setRandomPosition(0, 900, 1000, 900);
        break;
    }
  }

  update() {
    
    //player invulnarbility timer
    if (this.playerSettings.isInv && this.time.now > this.playerSettings.invTimer) {
      this.playerSettings.isInv = false;
    }

    // Text for score, stage and hp
    this.stageT.setText("Stage: " + this.numSprt);
    this.scoreT.setText("Score: " + this.actScore);
    this.playerHP.setText("HP: " + this.playerSettings.playerHP);
    this.expT.setText("EXP: " + this.playerSettings.expCount);

    //create sprt
    if(this.score >= this.numSprt && (this.numSprt + 1) % 5 === 0 && this.numSprt != 0){
      for (let i = 0; i < this.numSprt - this.numSprt / 5; i++) {
        // Create dummy sprite
        this.sprt = this.physics.add.sprite(0, 0, "sprt");
        this.sprt.scale = 0.25;
        this.sprt.health = 100;
        this.randomPozSprt();
        this.sprts.add(this.sprt);
        this.physics.add.overlap(this.projectile, this.sprt, this.projectileSpriteCollision, null, this);
        this.physics.add.overlap(this.player, this.sprt, this.playerSpriteCollision, null, this);
        this.sprt.setCollideWorldBounds(true);
      }
      for(let i = 0; i < this.numSprt / 5; i++){
        this.sprt = this.physics.add.sprite(0, 0, "slime");
        this.sprt.scale = 0.5;
        this.sprt.health = 100 + (this.numSprt / 5) * 50;
        this.randomPozSprt();
        this.sprts.add(this.sprt);
        this.physics.add.overlap(this.projectile, this.sprt, this.projectileSpriteCollision, null, this);
        this.physics.add.overlap(this.player, this.sprt, this.playerSpriteCollision, null, this);
        this.sprt.setCollideWorldBounds(true);
      }
      this.numSprt++;
      this.score = 0;
    }else if(this.score >= this.numSprt){
      
        for (let i = 0; i <= this.numSprt; i++) {
          // Create dummy sprite
          this.sprt = this.physics.add.sprite(0, 0, "sprt");
          this.sprt.scale = 0.25;
          this.sprt.health = 100;
          this.randomPozSprt();
          this.sprts.add(this.sprt);
          this.physics.add.overlap(this.projectile, this.sprt, this.projectileSpriteCollision, null, this);
          this.physics.add.overlap(this.player, this.sprt, this.playerSpriteCollision, null, this);
          this.sprt.setCollideWorldBounds(true);
        }
        this.numSprt++;
        this.score = 0;
    }

    // Stop when no player input
    this.player.setVelocity(0);

    //move sprt and handle projectile sprt collision
    this.sprts.children.iterate((sprt) => {
      this.physics.moveTo(sprt, this.player.x, this.player.y, 50);
      this.physics.add.overlap(this.projectile, sprt, this.projectileSpriteCollision, null, this);
    }, this);

    //handle player exp collision
    this.exps.children.iterate((exp) => {
      this.physics.add.overlap(this.player, exp, this.playerExpCollision, null, this);
    }, this);

    // Player movement
    if (this.keys.A.isDown) {
      this.player.setVelocityX(-300);
    }
    if (this.keys.W.isDown) {
      this.player.setVelocityY(-300);
    }
    if (this.keys.S.isDown) {
      this.player.setVelocityY(300);
    }
    if (this.keys.D.isDown) {
      this.player.setVelocityX(300);
    }

    // Move sprites to player
    this.sprts.children.iterate((sprt) => {
      this.physics.moveTo(sprt, this.player.x, this.player.y, 50);
    }, this);

    if (this.playerSettings.playerHP === 0) {
      this.scene.start("Death");
    }

  }
}
