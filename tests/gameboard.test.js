// single ship placement
test('test successful placement of ship', () => {
    const gameboard = new Gameboard();
    const ship = gameboard.placeShip(4, [5,4], 'horizontal');

    // assert return value to be true (successful)
    expect(ship).toBeTruthy();

    // assert that every square along the ship's path points to the ship
    for (let i = 0; i < ship.length; i++) {
        expect(gameboard.board[5][4 + i]).toBe(ship);
    }

    // neighbouring cells remain 0 (check how many cells contain 0)
    let count = 0;
    const size = 10;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (gameboard.board[i][j] === 0) {
                count++;
            }
        }
    }
    expect(count).toBe(96);

    // check that placedship array grows by 1
    expect(gameboard.placedShips.length).toBe(1);
});

test('test placement of ship near right edge', () => {
    const gameboard = new Gameboard();

    // place at right
    const ship = gameboard.placeShip(4, [5,7], "horizontal");
    expect(ship).toBeTruthy();

    // assert that placement direction is flipped left
    for (let i = 0; i < ship.length; i++) {
        expect(gameboard.board[5][7 - i]).toBe(ship);
    }

    // assert that neighbouring cells remain 0
    let count = 0;
    const size = 10;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (gameboard.board[i][j] === 0) {
                count++;
            }
        }
    }
    expect(count).toBe(96);
    expect(gameboard.placedShips.length).toBe(1);
});

test('test placement of ship near bottom edge', () => {
    const gameboard = new Gameboard();

    // place at bottom
    const ship = gameboard.placeShip(4, [8,0], "vertical");
    expect(ship).toBeTruthy();

    // assert that placement direction is flipped up
    for (let i = 0; i < ship.length; i++) {
        expect(gameboard.board[8 - i][0]).toBe(ship);
    }

    // assert that neighbouring cells remain 0
    let count = 0;
    const size = 10;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (gameboard.board[i][j] === 0) {
                count++;
            }
        }
    }
    expect(count).toBe(96);
    expect(gameboard.placedShips.length).toBe(1);
});

test('test bottom right corner horizontal placement', () => {
    const gameboard = new Gameboard();

    // place at bottom
    const ship = gameboard.placeShip(4, [9,9], "horizontal");
    expect(ship).toBeTruthy();

    // assert that placement direction is flipped up
    for (let i = 0; i < ship.length; i++) {
        expect(gameboard.board[9][9 - i]).toBe(ship);
    }

    // assert that neighbouring cells remain 0
    let count = 0;
    const size = 10;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (gameboard.board[i][j] === 0) {
                count++;
            }
        }
    }
    expect(count).toBe(96);
    expect(gameboard.placedShips.length).toBe(1);
});

test('test bottom right corner vertical placement', () => {
    const gameboard = new Gameboard();

    // place at bottom
    const ship = gameboard.placeShip(4, [9,9], "vertical");
    expect(ship).toBeTruthy();

    // assert that placement direction is flipped up
    for (let i = 0; i < ship.length; i++) {
        expect(gameboard.board[9 - i][9]).toBe(ship);
    }

    // assert that neighbouring cells remain 0
    let count = 0;
    const size = 10;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (gameboard.board[i][j] === 0) {
                count++;
            }
        }
    }
    expect(count).toBe(96);
    expect(gameboard.placedShips.length).toBe(1);
})

// placement when ships already exist
test('should avoid overlap', () => {

});

test('should avoid overlap edge case', () => {

});