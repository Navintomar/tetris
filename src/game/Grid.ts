import { ROWS, COLS } from "./constants";

export class Grid {
  matrix: (number | null)[][] = [];

  constructor() {
    this.reset();
  }

  reset() {
    this.matrix = Array.from({ length: ROWS },
      () => Array(COLS).fill(null));
  }

  isValid(shape: number[][], x: number, y: number) {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) continue;
        const nx = x + c;
        const ny = y + r;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return false;
        if (ny >= 0 && this.matrix[ny][nx]) return false;
      }
    }
    return true;
  }

  merge(shape: number[][], x: number, y: number, color: number) {
    shape.forEach((row, r) =>
      row.forEach((val, c) => {
        if (val && y + r >= 0) this.matrix[y + r][x + c] = color;
      })
    );
  }

  clearLines(): number {
    let cleared = 0;
    this.matrix = this.matrix.filter(row => {
      if (row.every(v => v !== null)) {
        cleared++;
        return false;
      }
      return true;
    });
    while (this.matrix.length < ROWS) {
      this.matrix.unshift(Array(COLS).fill(null));
    }
    return cleared;
  }
}
