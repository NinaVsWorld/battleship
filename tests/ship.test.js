import { Ship } from "../src/modules/ship.js";

test("adds a hit to ship's hit counter", () => {
  const ship = new Ship(3);
  for (let i = 0; i < 3; i++) {
    ship.hit();
  }
  expect(ship.hits).toBe(3);
});

test("tests whether a ship is sunk", () => {
  const ship = new Ship(4);
  ship.hit();
  expect(ship.isSunk()).toBe(false);

  for (let i = 0; i < 3; i++) {
    ship.hit();
  }
  expect(ship.isSunk()).toBe(true);
});
