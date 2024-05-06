/* 
  apache and mysql server (end screen),
  create more enemies (ex. enemy that doesnt move to the player and shoots him
                            big fat boi
                            boss ),
                            
  set enemy scalling
  power ups,
  powers for player character,
  create obsticles,
  flesh out options menu,
  fix sprites,
  make sprite sheet work for player,
  
*/

class Scene1 extends Phaser.Scene {
  constructor() {
    super("Scene1");
  } 

  preload() {
    this.load.image("sprt", "img/ghost.png");
    this.load.image("projectile", "img/projectile.png");
    this.load.image("slime", "img/slime.png");
    this.load.image("background", "img/background.png");
    this.load.image("exp", "img/gem.png");
    this.load.spritesheet("player", "img/player.png", { frameWidth: 16, frameHeight: 16 });

  }

  create() {
    // Global variables

    // Background
    this.background = this.add.tileSprite(0, 0, this.worldWidth, this.worldHeight, "background");
    this.background.setOrigin(0); // Set origin to top-left corner
    this.background.setScale(35); // Adjust scale for texture repetition
    this.background.setDepth(-5);

    //score variables
    this.stageT;
    this.scoreT;
    this.actScore = 0;
    this.score = 0;

    //experiance variables
    this.exp;
    this.expT;

    //experiance pool
    this.expPool = this.physics.add.group({
      maxSize: 500, 
    });
    //fill experiance pool
    for (let i = 0; i < this.expPool.maxSize; i++) {
      let exp = this.expPool.create(0, 0, 'exp');
      exp.setScale(0.15);
      exp.setActive(false).setVisible(false);
    }
    
    //sprite variables
    this.sprt;
    this.sprtSpeed = 50;
    this.numSprt = 0;

    //powers variable
    this.goIn = true;
    this.counter = 5;

    //create projectile
    this.projectilePool = this.physics.add.group({
      maxSize: 50,
    });
    //fill projectile pool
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
    //fill sprite pool
    for (let i = 0; i < this.spritePool.maxSize; i++) {
      let sprite = this.spritePool.create(0, 0, 'sprt');
      sprite.health = 100;
      sprite.scale = 0.25;
      sprite.setActive(false).setVisible(false);
    }

    //projectile CD variables
    this.projectileCooldown = 500; 
    this.lastFiredTime = 0; 

    //hold projectile variables
    this.fireInterval = 50; 
    this.isFiring = false; 
    this.fireTimer = null;

    this.worldWidth = 2000; 
    this.worldHeight = 2000; 

    // Stage and score display
    this.stageT = this.add.text(20, 40, 'Stage', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.scoreT = this.add.text(20, 70, 'Score', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.playerHPT = this.add.text(800, 80, 'HP', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);
    this.expT = this.add.text(20, 100, 'EXP', { fontSize: '24px', fill: '#FFFFFF' }).setDepth(1);

    // Set the text to not scroll with the camera
    this.stageT.setScrollFactor(0);
    this.scoreT.setScrollFactor(0);
    this.playerHPT.setScrollFactor(0);
    this.expT.setScrollFactor(0);
    
    // Create player
    this.player = this.physics.add.sprite(this.worldWidth / 2, this.worldHeight / 2, "player");
    this.player.setScale(3);
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(5);

    this.playerSettings = {
      playerStartY: this.worldHeight / 2,
      playerStartX: this.worldWidth / 2,
      playerHP: 5,
      playerMaxHP: 5,
      isInv: false,
      invDuration: 1301,
      invTimer: 0,
      projectileDamage: 100,
      projectileSpeed: 10,
      expCount: 0,
      speed: 300
    };

    this.anims.create({
      key: 'player_walk_down',
      frames: this.anims.generateFrameNumbers('player', { start: 0, end: 2 }),
      frameRate: 5,
      repeat: -1
    });
    this.anims.create({
      key: 'player_walk_up',
      frames: this.anims.generateFrameNumbers('player', { start: 36, end: 38 }),
      frameRate: 5,
      repeat: -1
    });
    
    this.anims.create({
      key: 'player_walk_left',
      frames: this.anims.generateFrameNumbers('player', { start: 12, end: 14 }),
      frameRate: 5,
      repeat: -1
    });
    this.anims.create({
      key: 'player_walk_right',
      frames: this.anims.generateFrameNumbers('player', { start: 24, end: 26 }),
      frameRate: 5,
      repeat: -1
    });

    //player movment keys
    this.keys = this.input.keyboard.addKeys("W,A,S,D,LEFT,RIGHT,UP,DOWN");

    // rectangle starting area
    const rectWidth = 200; 
    const rectHeight = 200; 
    const rectX = this.worldWidth / 2 - rectWidth / 2;
    const rectY = this.worldHeight / 2 - rectHeight / 2;
    const graphics = this.add.graphics();
    graphics.setDepth(-1);
    graphics.fillStyle(0x808080, 1); 
    graphics.fillRect(rectX, rectY, rectWidth, rectHeight);

    this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.startFollow(this.player);
    this.cameras.main.centerOn(this.worldWidth / 2, this.worldHeight / 2);

    // Set the initial position of the camera to the middle of the game world
    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.startFollow(this.player);
    this.cameras.main.centerOn(this.worldHeight / 2, this.worldWidth / 2);

    //projectile fire hold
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

    //collisions
    this.physics.add.overlap(this.projectilePool, this.spritePool, this.projectileSpriteCollision, null, this);
    this.physics.add.overlap(this.player, this.spritePool, this.playerSpriteCollision, null, this);
    this.physics.add.overlap(this.player, this.expPool, this.playerExpCollision, null, this);
    this.physics.add.collider(this.spritePool, this.spritePool);

  //bcreate
  }

  update() {

    //player invulnerability timer
    if (this.playerSettings.isInv && this.time.now > this.playerSettings.invTimer) {
        this.playerSettings.isInv = false;
    }

    // Text for score, stage and hp
    if (this.stageT.text !== "Stage: " + this.numSprt) {
        this.stageT.setText("Stage: " + this.numSprt);
    }
    if (this.scoreT.text !== "Score: " + this.actScore) {
        this.scoreT.setText("Score: " + this.actScore);
    }
    if (this.playerHPT.text !== "HP: " + this.playerSettings.playerHP) {
        this.playerHPT.setText("HP: " + this.playerSettings.playerHP + " / " + this.playerSettings.playerMaxHP);
    }
    if (this.expT.text !== "EXP: " + this.playerSettings.expCount) {
        this.expT.setText("EXP: " + this.playerSettings.expCount);
    }

    //create new sprites
    if(this.score >= this.numSprt){ 
      for (let i = 0; i <= this.numSprt; i++) {
        let sprite = this.spritePool.getFirstDead(false);
        if (sprite) {
          sprite.health = 100;
          if (!sprite.active || !sprite.visible) {
            sprite.setActive(true).setVisible(true);
          }
          this.randomPozSprtHard(sprite);
        } else {
          // If there's no dead sprite, exit the loop
          break;
        }
      }
      if ((this.sprtSpeed + 100) < this.playerSettings.speed) {
        this.sprtSpeed += 10;
      }
      this.numSprt++;
      this.score = 0;
    }
    
    //move sprt and handle projectile sprt collision
    this.spritePool.children.iterate((sprt) => {
      if (sprt.visible && sprt.active){
        this.physics.moveToObject(sprt, this.player, this.sprtSpeed);

        if(sprt.x < this.player.x){
          sprt.setFlipX(true);
        }else{
          sprt.setFlipX(false);
        }
      
      }
    }, this);

    // Stop when no player input
    this.player.setVelocity(0);
    
    // Player movement
    if (this.keys.A.isDown || this.keys.LEFT.isDown) {
      this.player.setVelocityX(-this.playerSettings.speed);
      this.player.play('player_walk_left', true);
    }
    if (this.keys.W.isDown || this.keys.UP.isDown) {
        this.player.setVelocityY(-this.playerSettings.speed);
        this.player.play('player_walk_up', true);
    }
    if (this.keys.S.isDown || this.keys.DOWN.isDown) {
        this.player.setVelocityY(this.playerSettings.speed);
        this.player.play('player_walk_down', true);
    }
    if (this.keys.D.isDown || this.keys.RIGHT.isDown) {
        this.player.setVelocityX(this.playerSettings.speed);
        this.player.play('player_walk_right', true);
    }

    //handle death
    if (this.playerSettings.playerHP === 0) {
      this.scene.start("Death");
    }

    //handle player powers
    if(this.playerSettings.expCount >= this.counter && this.goIn && this.playerSettings.expCount != 0){
      if (this.scene.isActive('Powers')) {
        this.scene.stop('Powers');
        this.scene.resume('Scene1');
      } else {
        this.scene.pause('Scene1');
        this.scene.launch('Powers', { playerSettings: this.playerSettings });
      }
      this.goIn = false;
      console.log("Current player speed " + this.playerSettings.speed);
      console.log("Current player damage " + this.playerSettings.projectileDamage);
      console.log("Current player Projectile speed " + this.playerSettings.projectileSpeed);
      console.log("Current player hp " + this.playerSettings.playerHP);
    }
    if(this.playerSettings.expCount % this.counter == 1 && this.goIn == false){
      this.goIn = true;
      this.counter += this.numSprt;
    }

    //bupdate
  }

  fireProjectile() {
    const timeElapsed = this.time.now - this.lastFiredTime;

    if (this.input.activePointer.isDown && timeElapsed >= this.projectileCooldown) {
      let projectile = this.projectilePool.getFirstDead(false);

      if (projectile) {
        projectile.setActive(true).setVisible(true);
        projectile.setPosition(this.player.x, this.player.y);

        projectile.setVelocity(this.playerSettings.projectileSpeed);

        const worldX = this.input.activePointer.worldX;
        const worldY = this.input.activePointer.worldY;

        this.physics.moveTo(projectile, worldX, worldY, 500);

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
        let exp = this.expPool.getFirstDead(false);
        if (exp) {
            exp.setActive(true).setVisible(true);
            exp.setPosition(sprt.x, sprt.y);
        };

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

  playerExpCollision(player, exp){
    if(exp.visible && exp.active){
      this.expPool.killAndHide(exp);
      exp.body.reset(0, 0);
      this.playerSettings.expCount++;
      this.physics.overlap(this.player, exp, null, null, this);
    }

  }

  randomPozSprt(sprite) {
    const edgeBuffer = 75;

    let st = Math.floor(Math.random() * 4) + 1;

    switch (st) {
        case 1:
            sprite.setPosition(-edgeBuffer, Phaser.Math.Between(0, this.worldHeight));
        break;

        case 2:
            sprite.setPosition(Phaser.Math.Between(0, this.worldWidth), -edgeBuffer);
        break;

        case 3:
            sprite.setPosition(this.worldWidth + edgeBuffer, Phaser.Math.Between(0, this.worldHeight));
        break;

        case 4:
            sprite.setPosition(Phaser.Math.Between(0, this.worldWidth), this.worldHeight + edgeBuffer);
        break;
    }

    let overlap = false;
    this.spritePool.children.iterate(existingSprite => {
        if (existingSprite !== sprite && Phaser.Geom.Intersects.RectangleToRectangle(sprite.getBounds(), existingSprite.getBounds())) {
            overlap = true;
            return false;
        }
    });

    if (overlap) {
        this.randomPozSprt(sprite);
    }
  }

  randomPozSprtHard(sprite) {
    const camera = this.cameras.main;
    const edgeBuffer = 0;

    let st = Math.floor(Math.random() * 4) + 1;

    switch (st) {
        case 1:
            sprite.setPosition(camera.worldView.left - edgeBuffer, Phaser.Math.Between(camera.worldView.top, camera.worldView.bottom));
        break;

        case 2:
            sprite.setPosition(Phaser.Math.Between(camera.worldView.left, camera.worldView.right), camera.worldView.top - edgeBuffer);
        break;

        case 3:
            sprite.setPosition(camera.worldView.right + edgeBuffer, Phaser.Math.Between(camera.worldView.top, camera.worldView.bottom));
        break;

        case 4:
            sprite.setPosition(Phaser.Math.Between(camera.worldView.left, camera.worldView.right), camera.worldView.bottom + edgeBuffer);
        break;
    }
  }
}
