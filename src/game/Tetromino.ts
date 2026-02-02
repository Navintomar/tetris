import { SHAPES } from "./constants";

const COLORS = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff, 0xffa500];

export class Tetromino {
  shape: number[][];
  x = 3;
  y = -1;
  color: number;

  constructor() {
    const index = Math.floor(Math.random() * SHAPES.length);
    // Deep copy the shape to avoid mutating the original
    this.shape = SHAPES[index].map(row => [...row]);
    this.color = COLORS[index];
  }

  rotate() {
    this.shape = this.shape[0].map((_, i) =>
      this.shape.map(row => row[i]).reverse()
    );
  }
}
