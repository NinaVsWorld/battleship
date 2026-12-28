class Gameboard {
    constructor() {
        this.board = Array.from({length : 10}, () => new Array(10).fill(0));
        this.placedShips = [];
        this.missedAttacks = new Set();
    }

    placeShip(length, [row, col], direction) {
        if (length <= 0 || length > 4) return;
        if (row < 0 || row > 9 || col < 0 || col > 9) return;
        if (direction !== "vertical" && direction !== "horizontal") return;

        // generate all possible paths (2 paths for each direction)
        const paths = this.#generatePaths(length, [row, col], direction);

        // verify all possible paths and return best one
        const bestPath = this.#verifyPath(paths);

        // place the verified path
        // return the ship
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
            const coord = [row + rowDelta * i][col + colDelta * i];
            path1.push(coord);
        }

        // build opposite direction
        const path2 = [];
        for (let i = 0; i < length; i++) {
            const coord = [row - rowDelta * i][col - colDelta * i];
            path2.push(coord);
        }

        paths.push(path1);
        paths.push(path2);
        return paths;
    }

    #verifyPath(candidatePaths) {
        for (const path of candidatePaths) {
            if (this.#isPathValid(path)) return true;
        }
        return false;
    }

    #isPathValid(path) {
        for (coord of path) {
            const row = coord.row;
            const col = coord.col;

            if (row < 0 || row > 9 || col < 0 || col > 0) return false;

            // verify overlaps
            if (this.board[row][col] !== 0) return false;
        }
        return true;
    }
}