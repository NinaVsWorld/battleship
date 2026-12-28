import { Gameboard } from "../src/modules/gameboard.js";

// single ship placement
function checkZeroCells(gameboard) {
  let count = 0;
  const size = 10;
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (gameboard.board[i][j] === 0) {
        count++;
      }
    }
  }
  return count;
}

test("test successful placement of ship", () => {
  const gameboard = new Gameboard();
  const ship = gameboard.placeShip(4, [5, 4], "horizontal");

  // assert return value to be true (successful)
  expect(ship).toBeTruthy();

  // assert that every square along the ship's path points to the ship
  for (let i = 0; i < ship.length; i++) {
    expect(gameboard.board[5][4 + i]).toBe(ship);
  }

  // neighbouring cells remain 0 (check how many cells contain 0)
  const count = checkZeroCells(gameboard);
  expect(count).toBe(96);

  // check that placedship array grows by 1
  expect(gameboard.placedShips.length).toBe(1);
});

test("test placement of ship near right edge", () => {
  const gameboard = new Gameboard();

  // place at right
  const ship = gameboard.placeShip(4, [5, 7], "horizontal");
  expect(ship).toBeTruthy();

  // assert that placement direction is flipped left
  for (let i = 0; i < ship.length; i++) {
    expect(gameboard.board[5][7 - i]).toBe(ship);
  }

  // assert that neighbouring cells remain 0
  const count = checkZeroCells(gameboard);
  expect(count).toBe(96);
  expect(gameboard.placedShips.length).toBe(1);
});

test("test placement of ship near bottom edge", () => {
  const gameboard = new Gameboard();

  // place at bottom
  const ship = gameboard.placeShip(4, [8, 0], "vertical");
  expect(ship).toBeTruthy();

  // assert that placement direction is flipped up
  for (let i = 0; i < ship.length; i++) {
    expect(gameboard.board[8 - i][0]).toBe(ship);
  }

  // assert that neighbouring cells remain 0
  const count = checkZeroCells(gameboard);
  expect(count).toBe(96);
  expect(gameboard.placedShips.length).toBe(1);
});

test("test bottom right corner horizontal placement", () => {
  const gameboard = new Gameboard();

  // place at bottom
  const ship = gameboard.placeShip(4, [9, 9], "horizontal");
  expect(ship).toBeTruthy();

  // assert that placement direction is flipped up
  for (let i = 0; i < ship.length; i++) {
    expect(gameboard.board[9][9 - i]).toBe(ship);
  }

  // assert that neighbouring cells remain 0
  const count = checkZeroCells(gameboard);
  expect(count).toBe(96);
  expect(gameboard.placedShips.length).toBe(1);
});

test("test bottom right corner vertical placement", () => {
  const gameboard = new Gameboard();

  // place at bottom
  const ship = gameboard.placeShip(4, [9, 9], "vertical");
  expect(ship).toBeTruthy();

  // assert that placement direction is flipped up
  for (let i = 0; i < ship.length; i++) {
    expect(gameboard.board[9 - i][9]).toBe(ship);
  }

  // assert that neighbouring cells remain 0
  const count = checkZeroCells(gameboard);
  expect(count).toBe(96);
  expect(gameboard.placedShips.length).toBe(1);
});

// placement when ships already exist
test("should avoid overlap", () => {
  const gameboard = new Gameboard();
  const ship1 = gameboard.placeShip(3, [5, 4], "horizontal");
  const ship2 = gameboard.placeShip(3, [5, 2], "horizontal");

  // assert that ship2 is on the same axis, but flipped and within bounds
  expect(gameboard.board[5][2]).toBe(ship2);
  expect(gameboard.board[5][0]).toBe(ship2);
});

test("blocking primary path", () => {
    const gameboard = new Gameboard();
    const ship1 = gameboard.placeShip(3, [5,5], "horizontal");
    const ship2 = gameboard.placeShip(3, [5,4], "horizontal");

    expect(gameboard.board[5][5]).toBe(ship1);

    for (let i = 0; i < ship2.length; i++) {
        expect(gameboard.board[5][4 - i]).toBe(ship2);
    }
});

test("blocking forward and backwards path on same axis", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(3, [5,6], "horizontal");
    gameboard.placeShip(3, [5,0], "horizontal");
    const ship3 = gameboard.placeShip(3, [5,4], "horizontal");

    expect(ship3).toBeFalsy();
    expect(gameboard.placedShips.length).toBe(2);
});

test("test perpendicular overlap", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(3, [3,5], "vertical");
    const ship = gameboard.placeShip(3, [4,4], "horizontal");

    for (let i = 0; i < ship.length; i++) {
        expect(gameboard.board[4][4 - i]).toBe(ship);
    }
});

test("already occupied starting cell", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, [5,4], "horizontal");
    const ship = gameboard.placeShip(2, [5,4], "horizontal");
    expect(ship).toBeFalsy();
});

test("blocked by ship and wall", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, [2,1], "horizontal");
    const ship = gameboard.placeShip(3, [0,1], "vertical");
    expect(ship).toBeFalsy();
});

test("invalid inputs", () => {
    const gameboard = new Gameboard();
    const ship1 = gameboard.placeShip(2, [-1,0], "horizontal");
    const ship2 = gameboard.placeShip(2, [10,0], "vertical");
    const ship3 = gameboard.placeShip(4, [6,1], "diagonal");

    expect(ship1).toBeFalsy();
    expect(ship2).toBeFalsy();
    expect(ship3).toBeFalsy();
    expect(gameboard.placedShips.length).toBe(0);
});

// random placement test
