import { Ship } from "./ship.js";

export class Gameboard {
  constructor() {
    this.board = Array.from({ length: 10 }, () => new Array(10).fill(0));
    this.placedShips = [];
  }

  placeShip(length, [row, col], direction) {
    if (length <= 0 || length > 4) return;
    if (row < 0 || row > 9 || col < 0 || col > 9) return;
    if (direction !== "vertical" && direction !== "horizontal") return;

    // generate all possible paths (2 paths for each direction)
    const paths = this.#generatePaths(length, [row, col], direction);

    // verify all possible paths and return best one
    const bestPath = this.#verifyPath(paths);

    // early exit if no path is found
    if (!bestPath) return;

    // place the ship on best path
    const ship = new Ship(length);
    for (const [r, c] of bestPath) {
      this.board[r][c] = ship;
    }

    this.placedShips.push(ship);
    return ship;
  }

  #generatePaths(length, [row, col], direction) {
    const paths = [];
    let rowDelta = 0;
    let colDelta = 0;

    if (direction === "vertical") rowDelta = 1;
    if (direction === "horizontal") colDelta = 1;

    // build 1st direction
    const path1 = [];
    for (let i = 0; i < length; i++) {
      const coord = [row + rowDelta * i, col + colDelta * i];
      path1.push(coord);
    }

    // build opposite direction
    const path2 = [];
    for (let i = 0; i < length; i++) {
      const coord = [row - rowDelta * i, col - colDelta * i];
      path2.push(coord);
    }

    paths.push(path1);
    paths.push(path2);
    return paths;
  }

  #verifyPath(candidatePaths) {
    for (const path of candidatePaths) {
      if (this.#isPathValid(path)) return path;
    }
    return;
  }

  #isPathValid(path) {
    for (const [row, col] of path) {
      if (row < 0 || row > 9 || col < 0 || col > 9) return false;

      // verify overlaps
      if (this.board[row][col] !== 0) return false;
    }
    return true;
  }

  receiveAttack([row, col]) {
    if (row < 0 || row > 9 || col < 0 || col > 9) {
      return false;
    }

    // if the hit is 0, change to -1 (miss)
    if (this.board[row][col] === 0) {
      this.board[row][col] = -1;
      return true;
    }

    // if the hit is -1 or 1 (already hit)
    if (this.board[row][col] === 1 || this.board[row][col] === -1) {
      return false;
    }

    const ship = this.board[row][col];
    ship.hit();
    this.board[row][col] = 1;
    return true;
  }

  allSunk() {
    for (const ship of this.placedShips) {
        if (!ship.isSunk()) return false;
    }
    return true;
  }
}
