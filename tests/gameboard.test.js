import { Gameboard } from "../src/modules/gameboard.js";

let gameboard;
beforeEach(() => {
  gameboard = new Gameboard();
});

describe("placeShip", () => {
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
    const ship1 = gameboard.placeShip(3, [5, 4], "horizontal");
    const ship2 = gameboard.placeShip(3, [5, 2], "horizontal");

    // assert that ship2 is on the same axis, but flipped and within bounds
    expect(gameboard.board[5][2]).toBe(ship2);
    expect(gameboard.board[5][0]).toBe(ship2);
  });

  test("blocking primary path", () => {
    const ship1 = gameboard.placeShip(3, [5, 5], "horizontal");
    const ship2 = gameboard.placeShip(3, [5, 4], "horizontal");

    expect(gameboard.board[5][5]).toBe(ship1);

    for (let i = 0; i < ship2.length; i++) {
      expect(gameboard.board[5][4 - i]).toBe(ship2);
    }
  });

  test("blocking forward and backwards path on same axis", () => {
    gameboard.placeShip(3, [5, 6], "horizontal");
    gameboard.placeShip(3, [5, 0], "horizontal");
    const ship3 = gameboard.placeShip(3, [5, 4], "horizontal");

    expect(ship3).toBeFalsy();
    expect(gameboard.placedShips.length).toBe(2);
  });

  test("test perpendicular overlap", () => {
    gameboard.placeShip(3, [3, 5], "vertical");
    const ship = gameboard.placeShip(3, [4, 4], "horizontal");

    for (let i = 0; i < ship.length; i++) {
      expect(gameboard.board[4][4 - i]).toBe(ship);
    }
  });

  test("already occupied starting cell", () => {
    gameboard.placeShip(1, [5, 4], "horizontal");
    const ship = gameboard.placeShip(2, [5, 4], "horizontal");
    expect(ship).toBeFalsy();
  });

  test("blocked by ship and wall", () => {
    gameboard.placeShip(1, [2, 1], "horizontal");
    const ship = gameboard.placeShip(3, [0, 1], "vertical");
    expect(ship).toBeFalsy();
  });

  test("invalid inputs", () => {
    const ship1 = gameboard.placeShip(2, [-1, 0], "horizontal");
    const ship2 = gameboard.placeShip(2, [10, 0], "vertical");
    const ship3 = gameboard.placeShip(4, [6, 1], "diagonal");

    expect(ship1).toBeFalsy();
    expect(ship2).toBeFalsy();
    expect(ship3).toBeFalsy();
    expect(gameboard.placedShips.length).toBe(0);
  });
});

// random placement test

describe("receiveAttack", () => {
  test("invalid coordinate", () => {
    const ship = gameboard.placeShip(1, [2, 3], "vertical");
    const attack1 = gameboard.receiveAttack([-1, 0]);
    const attack2 = gameboard.receiveAttack([10, 0]);
    const attack3 = gameboard.receiveAttack([4, 10]);

    expect(attack1).toBe(false);
    expect(attack2).toBe(false);
    expect(attack3).toBe(false);
    expect(gameboard.board[2][3]).toBe(ship);
  });

  test("attack hit a ship", () => {
    const ship = gameboard.placeShip(2, [5, 4], "horizontal");
    const attacked = gameboard.receiveAttack([5, 4]);
    expect(attacked).toBe(true);
    expect(ship.hits).toBe(1);
    expect(ship.isSunk()).toBe(false);
    expect(gameboard.board[5][4]).toBe(1);
    expect(gameboard.board[5][5]).toBe(ship);
  });

  test("sinking a ship", () => {
    const ship = gameboard.placeShip(4, [5, 4], "horizontal");

    // attack the whole ship
    for (let i = 0; i < ship.length; i++) {
      const attacked = gameboard.receiveAttack([5, 4 + i]);
      expect(attacked).toBe(true);
      expect(gameboard.board[5][4 + i]).toBe(1);
    }

    expect(ship.isSunk()).toBe(true);
  });

  test("attack missed", () => {
    const ship = gameboard.placeShip(1, [2, 3], "vertical");
    const attacked = gameboard.receiveAttack([2, 2]);
    expect(attacked).toBe(true);
    expect(gameboard.board[2][2]).toBe(-1);
    expect(ship.hits).toBe(0);
    expect(ship.isSunk()).toBe(false);
    expect(gameboard.board[2][3]).toBe(ship);
  });

  test("reattacking an already hit ship", () => {
    const ship = gameboard.placeShip(1, [2, 3], "vertical");
    const attack1 = gameboard.receiveAttack([2, 3]);
    const attack2 = gameboard.receiveAttack([2, 3]);
    expect(attack1).toBe(true);
    expect(attack2).toBe(false);
    expect(ship.hits).toBe(1);
  });

  test("reattacking an already missed square", () => {
    const ship = gameboard.placeShip(1, [2, 3], "vertical");
    const attack1 = gameboard.receiveAttack([2, 2]);
    const attack2 = gameboard.receiveAttack([2, 2]);
    expect(ship.hits).toBe(0);
    expect(attack1).toBe(true);
    expect(attack2).toBe(false);
    expect(gameboard.board[2][2]).toBe(-1);
  });
});

describe("allSunk", () => {
    test("all ships aren't sunk", () => {
        gameboard.placeShip(1, [0,0], "horizontal");
        gameboard.placeShip(1, [5,5], "vertical");
        gameboard.receiveAttack([0,0]);
        expect(gameboard.allSunk()).toBe(false);
    });

    test("all ships are sunk", () => {
        gameboard.placeShip(1, [0,0], "horizontal");
        gameboard.placeShip(1, [5,5], "vertical");
        gameboard.receiveAttack([0,0]);
        gameboard.receiveAttack([5,5]);
        expect(gameboard.allSunk()).toBe(true);
    });
});