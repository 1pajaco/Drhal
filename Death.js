class Death extends Phaser.Scene {
    constructor() {
      super("Death");
    }

    create() {
        //this.add.image(400, 300, 'background');
      
        this.add.text(300, 100, 'DEATH', { fontSize: '128px', fill: '#fff' });

        //Again
        let playAgainButtonRect = this.add.rectangle(500, 300, 300, 50, 0x123456)
            .setInteractive()
            .on('pointerdown', () => this.playAgain());
        playAgainButtonRect.setStrokeStyle(2, 0xffffff);
        let playAgainButton = this.add.text(400, 300, 'Play Again?', { fontSize: '32px', fill: '#fff' })
        Phaser.Display.Align.In.Center(playAgainButton, playAgainButtonRect);

        this.sendScoreToPHP(this.scene.get('Scene1').actScore);
    }
  
    sendScoreToPHP(score) {
      const xhr = new XMLHttpRequest();
      const url = 'write_score.php'; // Path to your PHP script
      const params = 'score=' + score;
  
      xhr.open('POST', url, true);
      xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      xhr.onreadystatechange = function() {
        if (xhr.readyState == 4 && xhr.status == 200) {
          console.log('Score saved to score.txt');
        }
      };
      xhr.send(params);
    }
    

    playAgain() {
        this.scene.start("MainMenu");
      }
}