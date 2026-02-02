import Phaser from "phaser";
import { Grid } from "./Grid";
import { Tetromino } from "./Tetromino";
import { BLOCK, ROWS, COLS } from "./constants";

export class GameScene extends Phaser.Scene {
  grid!: Grid;
  piece!: Tetromino;
  nextPiece!: Tetromino;
  heldPiece: Tetromino | null = null;
  timer: number = 0;
  score: number = 0;
  level: number = 1;
  linesCleared: number = 0;
  gameOver: boolean = false;
  scoreText!: Phaser.GameObjects.Text;
  levelText!: Phaser.GameObjects.Text;
  linesText!: Phaser.GameObjects.Text;
  gameOverText!: Phaser.GameObjects.Text;
  restartText!: Phaser.GameObjects.Text;
  dropSpeed: number = 500;
  canHold: boolean = true;
  
  // Touch gesture support
  touchStartX: number = 0;
  touchStartY: number = 0;
  touchStartTime: number = 0;
  swipeThreshold: number = 30;
  tapThreshold: number = 200;

  constructor() {
    super({ key: "GameScene" });
  }

  preload() {
    console.log("GameScene preload");
  }

  create() {
    console.log("GameScene create");
    
    // Initialize game state
    this.grid = new Grid();
    this.piece = new Tetromino();
    this.nextPiece = new Tetromino();
    this.heldPiece = null;
    this.canHold = true;
    this.timer = 0;
    this.score = 0;
    this.level = 1;
    this.linesCleared = 0;
    this.gameOver = false;
    this.dropSpeed = 500;

    // Add UI display
    this.scoreText = this.add.text(320, 20, `Score: 0`, {
      fontSize: "14px",
      color: "#fff",
      fontFamily: "Arial",
      fontStyle: "bold"
    });

    this.levelText = this.add.text(320, 50, `Level: 1`, {
      fontSize: "14px",
      color: "#ffff00",
      fontFamily: "Arial",
      fontStyle: "bold"
    });

    this.linesText = this.add.text(320, 80, `Lines: 0`, {
      fontSize: "14px",
      color: "#00ff00",
      fontFamily: "Arial",
      fontStyle: "bold"
    });

    // Setup keyboard controls
    this.input.keyboard!.on("keydown-LEFT", () => {
      if (!this.gameOver) this.move(-1);
    });
    this.input.keyboard!.on("keydown-RIGHT", () => {
      if (!this.gameOver) this.move(1);
    });
    this.input.keyboard!.on("keydown-UP", () => {
      if (!this.gameOver) this.rotate();
    });
    this.input.keyboard!.on("keydown-DOWN", () => {
      if (!this.gameOver) this.drop();
    });
    this.input.keyboard!.on("keydown-SPACE", () => {
      if (!this.gameOver) this.hardDrop();
    });
    this.input.keyboard!.on("keydown-Z", () => {
      if (!this.gameOver) this.holdPiece();
    });
    this.input.keyboard!.on("keydown-C", () => {
      if (!this.gameOver) this.holdPiece();
    });
    this.input.keyboard!.on("keydown-ENTER", () => {
      if (this.gameOver) this.restartGame();
    });

    // Setup mobile button controls
    this.setupMobileControls();

    // Update displays
    this.updateInfoPanel();
    this.drawNextPiece();
    this.drawHoldPiece();

    console.log("GameScene create completed");
  }

  setupMobileControls() {
    // Get button elements
    const btnLeft = document.getElementById("btn-left");
    const btnRight = document.getElementById("btn-right");
    const btnRotate = document.getElementById("btn-rotate");
    const btnDrop = document.getElementById("btn-drop");
    const btnHardDrop = document.getElementById("btn-hard-drop");
    const btnHold = document.getElementById("btn-hold");
    const btnRestart = document.getElementById("btn-restart");

    // Attach button event listeners
    if (btnLeft) {
      btnLeft.addEventListener("touchstart", (e) => { e.preventDefault(); this.move(-1); });
      btnLeft.addEventListener("click", () => this.move(-1));
    }
    if (btnRight) {
      btnRight.addEventListener("touchstart", (e) => { e.preventDefault(); this.move(1); });
      btnRight.addEventListener("click", () => this.move(1));
    }
    if (btnRotate) {
      btnRotate.addEventListener("touchstart", (e) => { e.preventDefault(); this.rotate(); });
      btnRotate.addEventListener("click", () => this.rotate());
    }
    if (btnDrop) {
      btnDrop.addEventListener("touchstart", (e) => { e.preventDefault(); this.drop(); });
      btnDrop.addEventListener("click", () => this.drop());
    }
    if (btnHardDrop) {
      btnHardDrop.addEventListener("touchstart", (e) => { e.preventDefault(); this.hardDrop(); });
      btnHardDrop.addEventListener("click", () => this.hardDrop());
    }
    if (btnHold) {
      btnHold.addEventListener("touchstart", (e) => { e.preventDefault(); this.holdPiece(); });
      btnHold.addEventListener("click", () => this.holdPiece());
    }
    if (btnRestart) {
      btnRestart.addEventListener("touchstart", (e) => { e.preventDefault(); if (this.gameOver) this.restartGame(); });
      btnRestart.addEventListener("click", () => { if (this.gameOver) this.restartGame(); });
    }

    // Setup touch gesture controls on game container
    const gameContainer = document.getElementById("game-container");
    if (gameContainer) {
      gameContainer.addEventListener("touchstart", (e) => this.handleTouchStart(e));
      gameContainer.addEventListener("touchend", (e) => this.handleTouchEnd(e));
    }
  }

  handleTouchStart(event: TouchEvent) {
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      this.touchStartX = touch.clientX;
      this.touchStartY = touch.clientY;
      this.touchStartTime = Date.now();
    }
  }

  handleTouchEnd(event: TouchEvent) {
    if (event.changedTouches.length > 0 && !this.gameOver) {
      const touch = event.changedTouches[0];
      const endX = touch.clientX;
      const endY = touch.clientY;
      const endTime = Date.now();

      const deltaX = endX - this.touchStartX;
      const deltaY = endY - this.touchStartY;
      const deltaTime = endTime - this.touchStartTime;

      // Swipe detection
      if (deltaTime < 500) { // Quick gesture
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);

        // Horizontal swipe (left/right movement)
        if (absDeltaX > this.swipeThreshold && absDeltaX > absDeltaY) {
          if (deltaX < 0) {
            this.move(-1); // Swipe left
          } else {
            this.move(1); // Swipe right
          }
        }
        // Vertical swipe up (rotation)
        else if (deltaY < -this.swipeThreshold && absDeltaY > absDeltaX) {
          this.rotate();
        }
        // Vertical swipe down (soft drop)
        else if (deltaY > this.swipeThreshold && absDeltaY > absDeltaX) {
          this.drop();
        }
      }
    }
  }

  updateInfoPanel() {
    const scoreDisplay = document.getElementById("score-display");
    const levelDisplay = document.getElementById("level-display");
    const linesDisplay = document.getElementById("lines-display");

    if (scoreDisplay) scoreDisplay.textContent = `Score: ${this.score}`;
    if (levelDisplay) levelDisplay.textContent = `Level: ${this.level}`;
    if (linesDisplay) linesDisplay.textContent = `Lines: ${this.linesCleared}`;
  }

  update(time: number) {
    if (this.gameOver) return;

    if (time - this.timer > this.dropSpeed) {
      this.drop();
      this.timer = time;
    }
    this.draw();
  }

  drop() {
    if (this.grid.isValid(this.piece.shape, this.piece.x, this.piece.y + 1)) {
      this.piece.y++;
    } else {
      this.grid.merge(this.piece.shape, this.piece.x, this.piece.y, this.piece.color);
      const cleared = this.grid.clearLines();
      
      if (cleared > 0) {
        this.linesCleared += cleared;
        // Scoring system
        const scoreMultiplier = [0, 40, 100, 300, 1200];
        this.score += scoreMultiplier[cleared] * this.level;
        
        // Level up every 10 lines
        const newLevel = Math.floor(this.linesCleared / 10) + 1;
        if (newLevel > this.level) {
          this.level = newLevel;
          // Increase difficulty
          this.dropSpeed = Math.max(100, 500 - (this.level - 1) * 30);
        }
      }
      
      this.scoreText.setText(`Score: ${this.score}`);
      this.levelText.setText(`Level: ${this.level}`);
      this.linesText.setText(`Lines: ${this.linesCleared}`);
      this.updateInfoPanel();
      
      this.piece = this.nextPiece;
      this.nextPiece = new Tetromino();
      this.canHold = true; // Reset hold ability for new piece
      this.drawNextPiece();
      
      // Check game over
      if (!this.grid.isValid(this.piece.shape, this.piece.x, this.piece.y)) {
        this.endGame();
      }
    }
  }

  hardDrop() {
    let droppedLines = 0;
    while (this.grid.isValid(this.piece.shape, this.piece.x, this.piece.y + 1)) {
      this.piece.y++;
      droppedLines++;
    }
    // Bonus points for hard drop
    this.score += droppedLines;
    this.drop();
  }

  move(dir: number) {
    if (this.grid.isValid(this.piece.shape, this.piece.x + dir, this.piece.y)) {
      this.piece.x += dir;
    }
  }

  rotate() {
    const old = this.piece.shape;
    this.piece.rotate();
    if (!this.grid.isValid(this.piece.shape, this.piece.x, this.piece.y)) {
      this.piece.shape = old;
    }
  }

  holdPiece() {
    if (!this.canHold) return;

    if (this.heldPiece === null) {
      // First hold
      this.heldPiece = this.piece;
      this.piece = this.nextPiece;
      this.nextPiece = new Tetromino();
    } else {
      // Swap with held piece
      const temp = this.piece;
      this.piece = this.heldPiece;
      this.heldPiece = temp;
    }

    // Reset piece position for new piece
    this.piece.x = 3;
    this.piece.y = -1;

    // Check if the new piece fits
    if (!this.grid.isValid(this.piece.shape, this.piece.x, this.piece.y)) {
      this.endGame();
      return;
    }

    this.canHold = false;
    this.drawHoldPiece();
    this.drawNextPiece();
  }

  drawNextPiece() {
    const nextPieceDiv = document.getElementById("next-piece");
    if (nextPieceDiv) {
      // Display basic preview text (could be enhanced with visual blocks)
      const pieceTypes = ["I", "O", "T", "S", "Z", "J", "L"];
      const shapeIndex = Math.floor(Math.random() * 7);
      nextPieceDiv.textContent = `🔼 ${pieceTypes[shapeIndex]}`;
    }
  }

  drawHoldPiece() {
    const holdPieceDiv = document.getElementById("hold-piece");
    if (holdPieceDiv) {
      if (this.heldPiece === null) {
        holdPieceDiv.textContent = "Empty";
      } else {
        const pieceTypes = ["I", "O", "T", "S", "Z", "J", "L"];
        const shapeIndex = Math.floor(Math.random() * 7);
        holdPieceDiv.textContent = `⏸ ${pieceTypes[shapeIndex]}`;
      }
    }
  }

  endGame() {
    this.gameOver = true;
    
    // Semi-transparent overlay
    const overlay = this.add.rectangle(
      COLS * BLOCK / 2,
      ROWS * BLOCK / 2,
      COLS * BLOCK,
      ROWS * BLOCK,
      0x000000,
      0.7
    );
    
    this.gameOverText = this.add.text(
      COLS * BLOCK / 2,
      ROWS * BLOCK / 2 - 40,
      "GAME OVER",
      {
        fontSize: "36px",
        color: "#ff0000",
        fontFamily: "Arial",
        fontStyle: "bold",
        align: "center"
      }
    ).setOrigin(0.5);

    this.restartText = this.add.text(
      COLS * BLOCK / 2,
      ROWS * BLOCK / 2 + 20,
      "Press ENTER to Restart",
      {
        fontSize: "14px",
        color: "#ffffff",
        fontFamily: "Arial",
        align: "center"
      }
    ).setOrigin(0.5);

    const finalScoreText = this.add.text(
      COLS * BLOCK / 2,
      ROWS * BLOCK / 2 + 60,
      `Final Score: ${this.score}`,
      {
        fontSize: "16px",
        color: "#ffff00",
        fontFamily: "Arial",
        fontStyle: "bold",
        align: "center"
      }
    ).setOrigin(0.5);
  }

  restartGame() {
    console.log("Restarting game...");
    this.scene.restart();
  }

  draw() {
    this.children.removeAll();
    
    // Draw game background/border
    const borderRect = this.add.rectangle(
      COLS * BLOCK / 2,
      ROWS * BLOCK / 2,
      COLS * BLOCK + 4,
      ROWS * BLOCK + 4,
      0x1a1a1a
    );
    borderRect.setStrokeStyle(2, 0x00ff00);
    
    // Draw grid lines (optional, subtle)
    // this.drawGridLines();
    
    // Draw grid blocks
    for (let r = 0; r < this.grid.matrix.length; r++) {
      for (let c = 0; c < this.grid.matrix[r].length; c++) {
        const color = this.grid.matrix[r][c];
        if (color !== null) {
          this.drawBlock(c, r, color);
        }
      }
    }
    
    // Draw current piece with ghost piece preview
    this.drawGhostPiece();
    for (let r = 0; r < this.piece.shape.length; r++) {
      for (let c = 0; c < this.piece.shape[r].length; c++) {
        if (this.piece.shape[r][c]) {
          this.drawBlock(this.piece.x + c, this.piece.y + r, this.piece.color);
        }
      }
    }

    // Update UI
    this.scoreText.setText(`Score: ${this.score}`);
    this.levelText.setText(`Level: ${this.level}`);
    this.linesText.setText(`Lines: ${this.linesCleared}`);
    
    // Redraw game over screen if needed
    if (this.gameOver) {
      const overlay = this.add.rectangle(
        COLS * BLOCK / 2,
        ROWS * BLOCK / 2,
        COLS * BLOCK,
        ROWS * BLOCK,
        0x000000,
        0.7
      );
      
      this.gameOverText = this.add.text(
        COLS * BLOCK / 2,
        ROWS * BLOCK / 2 - 40,
        "GAME OVER",
        {
          fontSize: "36px",
          color: "#ff0000",
          fontFamily: "Arial",
          fontStyle: "bold",
          align: "center"
        }
      ).setOrigin(0.5);

      this.restartText = this.add.text(
        COLS * BLOCK / 2,
        ROWS * BLOCK / 2 + 20,
        "Press ENTER to Restart",
        {
          fontSize: "14px",
          color: "#ffffff",
          fontFamily: "Arial",
          align: "center"
        }
      ).setOrigin(0.5);

      this.add.text(
        COLS * BLOCK / 2,
        ROWS * BLOCK / 2 + 60,
        `Score: ${this.score} | Level: ${this.level}`,
        {
          fontSize: "16px",
          color: "#ffff00",
          fontFamily: "Arial",
          fontStyle: "bold",
          align: "center"
        }
      ).setOrigin(0.5);
    }
  }

  drawGhostPiece() {
    // Find where the piece would land
    let ghostY = this.piece.y;
    while (this.grid.isValid(this.piece.shape, this.piece.x, ghostY + 1)) {
      ghostY++;
    }

    // Draw ghost piece (transparent version)
    if (ghostY !== this.piece.y) {
      for (let r = 0; r < this.piece.shape.length; r++) {
        for (let c = 0; c < this.piece.shape[r].length; c++) {
          if (this.piece.shape[r][c]) {
            const x = this.piece.x + c;
            const y = ghostY + r;
            const rect = this.add.rectangle(
              x * BLOCK + BLOCK / 2,
              y * BLOCK + BLOCK / 2,
              BLOCK - 2,
              BLOCK - 2,
              this.piece.color,
              0.2
            );
            rect.setStrokeStyle(1, this.piece.color, 0.5);
          }
        }
      }
    }
  }

  drawBlock(x: number, y: number, color: number) {
    const rect = this.add.rectangle(
      x * BLOCK + BLOCK / 2,
      y * BLOCK + BLOCK / 2,
      BLOCK - 2,
      BLOCK - 2,
      color
    );
    // Add border for better visibility
    rect.setStrokeStyle(1, 0xffffff, 0.4);
  }

  drawGridLines() {
    // Optional: Draw grid lines for better visibility
    // Currently disabled as it can be visually busy
  }
}
