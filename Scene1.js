/* 
  apache and mysql server (end screen),
  create more enemies (ex. enemy that doesnt move to the player and shoots him
                            big fat boi
                            boss ),
  power ups,
  powers for player character,
  create obsticles,
  flesh out options menu,
  fix sprites,
  make sprite sheet work for player,
  get a background pattern and repeat it,
  fix exp,
  
*/

class Scene1 extends Phaser.Scene {
  constructor() {
    super("Scene1");
  }

  preload() {
    this.load.image("sprt", "img/spook1.png");
    this.load.image("projectile", "img/projectile.png");
    this.load.image("slime", "img/slime.png");
  }

  create() {

    // Global variables
    this.sprtSpeed = 50;

    this.player;
    this.playerSettings = {
      playerStartY: this.game.config.height / 2,
      playerStartX: this.game.config.width / 2,
      playerHP: 5,
      isInv: false,
      invDuration: 1301,
      invTimer: 0,
      projectileDamage: 100,
      expCount: 0
    };
    this.playerHPT;
    this.keys = this.input.keyboard.addKeys("W,A,S,D,LEFT,RIGHT,UP,DOWN");

    this.stageT;
    this.scoreT;
    this.actScore = 0;
    this.score = 0;

    this.exp;
    this.expT;
    // this.expPool = this.physics.add.group({
    //   maxSize: 1000, 
    // });

    // for (let i = 0; i < this.expPool.maxSize; i++) {
    //   let exp = this.expPool.create(0, 0, 'exp');
    //   exp.setActive(false).setVisible(false);
    // }
    
    this.sprt;
    this.bigsprt;
    this.numSprt = 0;

    this.angle;
    //this.projectile = false;

    //create projectile
    this.projectilePool = this.physics.add.group({
      maxSize: 150,
    });

    for (let i = 0; i < this.projectilePool.maxSize; i++) {
      let projectile = this.projectilePool.create(0, 0, 'projectile');
      projectile.displayHeight = 20;
      projectile.displayWidth = 20;
      projectile.setActive(false).setVisible(false);
    }
    
    // Create sprite pool
    this.spritePool = this.physics.add.group({
      maxSize: 50,
      collideWorldBounds: true,
      bounceX: 0.5, 
      bounceY: 0.5

    });

    for (let i = 0; i < this.spritePool.maxSize; i++) {
      let sprite = this.spritePool.create(0, 0, 'sprt');
      sprite.health = 100;
      sprite.scale = 1.0;
      sprite.setActive(false).setVisible(false);
    }

    //projectile CD
    this.projectileCooldown = 500; 
    this.lastFiredTime = 0; 

    //hold projectile
    this.fireInterval = 50; 
    this.isFiring = false; 
    this.fireTimer = null;

    this.worldWidth = 2000; 
    this.worldHeight = 2000; 

    // Stage and score display
    this.stageT = this.add.text(20, 40, 'Stage', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.scoreT = this.add.text(20, 70, 'Score', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.playerHPT = this.add.text(800, 60, 'HP', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.expT = this.add.text(20, 100, 'EXP', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);

    this.stageT.setScrollFactor(0);
    this.scoreT.setScrollFactor(0);
    this.playerHPT.setScrollFactor(0);
    this.expT.setScrollFactor(0);
    
    // Create player
    this.player = this.physics.add.sprite(this.playerSettings.playerStartX, this.playerSettings.playerStartY, "temp");
    this.player.displayWidth = 50;
    this.player.displayHeight = 50;
    this.player.setCollideWorldBounds(true);

    this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.startFollow(this.player);
    this.cameras.main.centerOn(this.worldWidth / 2, this.worldHeight / 2);

    // Set the initial position of the camera to the middle of the game world
    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.startFollow(this.player);
    this.cameras.main.centerOn(this.worldHeight / 2, this.worldWidth / 2);

    //projectile hold
    this.input.on('pointerdown', () => {
      if (!this.fireTimer && this.input.manager.activePointer.isDown) {
          this.fireTimer = this.time.addEvent({
              delay: this.fireInterval,
              callback: this.fireProjectile,
              callbackScope: this,
              loop: true
          });
      }
    });
  
    this.input.on('pointerup', () => {
      if (this.fireTimer) {
          this.fireTimer.destroy();
          this.fireTimer = null;
      }
    });

    //pause button map
    this.input.keyboard.on('keydown-ESC', this.togglePause, this);

    this.physics.add.overlap(this.projectilePool, this.spritePool, this.projectileSpriteCollision, null, this);
    this.physics.add.overlap(this.player, this.spritePool, this.playerSpriteCollision, null, this);
  }

  update() {

    this.physics.world.collide(this.spritePool);
    
    //player invulnarbility timer
    if (this.playerSettings.isInv && this.time.now > this.playerSettings.invTimer) {
      this.playerSettings.isInv = false;
    }

    // Text for score, stage and hp
    this.stageT.setText("Stage: " + this.numSprt);
    this.scoreT.setText("Score: " + this.actScore);
    this.playerHPT.setText("HP: " + this.playerSettings.playerHP);
    this.expT.setText("EXP: " + this.playerSettings.expCount);

    //create sprt
    // if(this.score >= this.numSprt && (this.numSprt + 1) % 5 === 0 && this.numSprt != 0){
    //   for (let i = 0; i < this.numSprt - this.numSprt / 5; i++) {
    //     let sprite = this.spritePool.getFirstDead(false);
    //     if (sprite) {
    //         sprite.setActive(true).setVisible(true);
    //         this.randomPozSprt(sprite);
    //     }
    //   }
      
    //   for(let i = 0; i < this.numSprt / 5; i++){
    //     let sprite = this.spritePool.getFirstDead(false); 
    //     if (sprite) {
    //         sprite.setActive(true).setVisible(true);
    //         this.randomPozSprt(sprite);
    //     }
    //   }
    //   this.numSprt++;
    //   this.score = 0;
    // }else 
    if(this.score >= this.numSprt){ 
      for (let i = 0; i <= this.numSprt; i++) {
        let sprite = this.spritePool.getFirstDead(false); 
        if (sprite) {
            sprite.health = 100;
            sprite.setActive(true).setVisible(true);
            this.randomPozSprt(sprite);
        }
      }
        this.sprtSpeed += 10;
        this.numSprt++;
        this.score = 0;
    }
    
    //move sprt and handle projectile sprt collision
    this.spritePool.children.iterate((sprt) => {
      if (sprt.visible && sprt.active){
        this.physics.moveTo(sprt, this.player.x, this.player.y, this.sprtSpeed);
      }
    }, this);

    // this.expPool.children.iterate((exp) => {
    //   if(exp.visible && exp.active){
    //     this.physics.add.overlap(this.player, exp, this.playerExpCollision, null, this);
    //   }
    // }, this);

    // Stop when no player input
    this.player.setVelocity(0);
    
    // Player movement
    if (this.keys.A.isDown || this.keys.LEFT.isDown) {
      this.player.setVelocityX(-300);
    }
    if (this.keys.W.isDown || this.keys.UP.isDown) {
        this.player.setVelocityY(-300);
    }
    if (this.keys.S.isDown || this.keys.DOWN.isDown) {
        this.player.setVelocityY(300);
    }
    if (this.keys.D.isDown || this.keys.RIGHT.isDown) {
        this.player.setVelocityX(300);
    }

    if (this.playerSettings.playerHP === 0) {
      this.scene.start("Death");
    }
  }

  fireProjectile() {
    const timeElapsed = this.time.now - this.lastFiredTime;

    if (this.input.activePointer.isDown && timeElapsed >= this.projectileCooldown) {
      let projectile = this.projectilePool.getFirstDead(false);

      if (projectile) {
        projectile.setActive(true).setVisible(true);
        projectile.setPosition(this.player.x, this.player.y);

        const worldX = this.input.activePointer.worldX;
        const worldY = this.input.activePointer.worldY;

        this.physics.moveTo(projectile, worldX, worldY, 500);

        const worldBounds = this.physics.world.bounds;
        projectile.body.setCollideWorldBounds(true);

        projectile.body.onWorldBounds = true
        projectile.body.world.on('worldbounds', function(body) {
            if (body.gameObject === projectile) {
                projectile.setActive(false).setVisible(false);
                projectile.setVelocity(0);
                projectile.body.reset(0, 0);
            }
        }, this);

        this.lastFiredTime = this.time.now;
      }
    }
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

  // Destroy the sprite and projectile upon collision with the projectile
  projectileSpriteCollision(projectile, sprt) {
    if (sprt.active && projectile.active){
      this.projectilePool.killAndHide(projectile);
      projectile.setVelocity(0);
      projectile.body.reset(0, 0);

      sprt.health -= this.playerSettings.projectileDamage;

      if (sprt.health <= 0) {
        // let exp = this.expPool.getFirstDead(false);
        // if (exp) {
        //     exp.setActive(true).setVisible(true);
        //     exp.setPosition(sprt.x, sprt.y);
        // };

        this.physics.overlap(this.player, sprt, null, null, this);
        this.physics.overlap(projectile, sprt, null, null, this);
        sprt.setVelocity(0);
        this.spritePool.killAndHide(sprt);
        this.score++;
        this.actScore += 100;
      }
    }
  }

  //player invulnarbility and damage
  playerSpriteCollision(player, sprt) {
    if (sprt.active && sprt.visible && (!this.playerSettings.isInv && this.playerSettings.playerHP > 0)) {
      this.playerSettings.playerHP--;
      this.playerSettings.isInv = true;
      this.playerSettings.invTimer = this.time.now + this.playerSettings.invDuration;
    }
  }

  // playerExpCollision(player, exp){
  //   if(exp.visible && exp.active){
  //     this.expPool.killAndHide(exp);
  //     this.playerSettings.expCount++;
  //     this.physics.overlap(this.player, exp, null, null, this);
  //   }

  // }

  randomPozSprt(sprite) {
    let st = Math.floor(Math.random() * 4) + 1;

    switch (st) {
        case 1:
            sprite.setPosition(Phaser.Math.Between(0, 0), Phaser.Math.Between(0, this.game.config.height));
            break;
        case 2:
            sprite.setPosition(Phaser.Math.Between(0, this.game.config.width), Phaser.Math.Between(0, 0));
            break;
        case 3:
            sprite.setPosition(Phaser.Math.Between(1000, this.game.config.width), Phaser.Math.Between(0, this.game.config.height));
            break;
        case 4:
            sprite.setPosition(Phaser.Math.Between(0, 1000), Phaser.Math.Between(900, 900));
            break;
    }

    let overlap = false;
    this.spritePool.children.iterate(existingSprite => {
        if (existingSprite !== sprite && Phaser.Geom.Intersects.RectangleToRectangle(sprite.getBounds(), existingSprite.getBounds())) {
            overlap = true;
            return;
        }
    });

    if (overlap) {
        this.randomPozSprt(sprite);
    }
  }
  
}
