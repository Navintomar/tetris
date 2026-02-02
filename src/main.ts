import Phaser from "phaser";
import { GameScene } from "./game/GameScene.ts";

console.log("Tetris main.ts loading...");

const gameContainer = document.getElementById("game-container");
console.log("Game container element:", gameContainer);

// Get responsive game dimensions
function getGameDimensions() {
  const container = document.getElementById("game-container");
  if (!container) return { width: 300, height: 600 };
  
  const rect = container.getBoundingClientRect();
  const maxHeight = Math.min(rect.height, window.innerHeight * 0.7);
  const width = 300;
  const height = 600;
  
  // Maintain 1:2 aspect ratio
  const scale = Math.min(1, maxHeight / height);
  return {
    width: Math.floor(width * scale),
    height: Math.floor(height * scale),
  };
}

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game-container",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 300,
    height: 600,
  },
  scene: GameScene,
};

const game = new Phaser.Game(config);

// Handle window resize
window.addEventListener("resize", () => {
  const dimensions = getGameDimensions();
  game.scale.setGameSize(dimensions.width, dimensions.height);
});

// Mobile controls setup
const buttons = {
  left: document.getElementById("btn-left"),
  right: document.getElementById("btn-right"),
  rotate: document.getElementById("btn-rotate"),
  drop: document.getElementById("btn-drop"),
  hardDrop: document.getElementById("btn-hard-drop"),
  hold: document.getElementById("btn-hold"),
  restart: document.getElementById("btn-restart"),
};

const handleButtonPress = (
  button: HTMLElement | null,
  key: string,
  eventType: "keydown" | "keyup"
) => {
  if (!button) return;
  
  button.addEventListener("pointerdown", () => {
    document.dispatchEvent(
      new KeyboardEvent(eventType, {
        key: key,
        code: key,
        bubbles: true,
      })
    );
  });
};

handleButtonPress(buttons.left, "ArrowLeft", "keydown");
handleButtonPress(buttons.right, "ArrowRight", "keydown");
handleButtonPress(buttons.rotate, "ArrowUp", "keydown");
handleButtonPress(buttons.drop, "ArrowDown", "keydown");
handleButtonPress(buttons.hardDrop, " ", "keydown");
handleButtonPress(buttons.hold, "z", "keydown");
handleButtonPress(buttons.restart, "r", "keydown");

// Show mobile controls on mobile devices
const mobileControls = document.getElementById("mobile-controls");
if (mobileControls) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (isMobile) {
    mobileControls.style.display = "flex";
  }
}
