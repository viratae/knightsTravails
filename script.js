function getMoves([x,y]) {
    const moves = [
        [x+1, y+2],
        [x+1, y-2],
        [x-1, y+2],
        [x-1, y-2],
        [x+2, y+1],
        [x+2, y-1],
        [x-2, y+1],
        [x-2, y-1],
    ]
    const validMoves = moves.filter(([x,y]) => {
        return (x >= 0 && y >= 0 && x <= 7 && y <= 7);
    })
    return validMoves;
}
let parents = {

}

function knightMoves([x1,y1], [x2,y2]) {
    let queue = [];
    let visited = [];
    const firstMove = new Move([x1,y1]);
    queue.push(firstMove);
    while(queue.length != 0) {
        let currentMove = queue.shift();
        if(currentMove.coordinates[0] == x2 && currentMove.coordinates[1] == y2) {
            console.log("You have reached the goal square");
            announceMoves(currentMove);
            return;
        }
        visited.push(currentMove);
        
        const validMoves = getMoves(currentMove.coordinates);
        const newMoves = validMoves.filter(move =>
            !visited.some(visited => visited.coordinates[0] === move[0] && visited.coordinates[1] === move[1])
        );
        newMoves.forEach(newMove => {
            queue.push(new Move (newMove, currentMove));
        });
    }
}

function announceMoves(final) {
    console.log("Here are the steps");
    let inOrder = [];
    while(final) {
        inOrder.unshift(final.coordinates);
        final = final.prev;
    }
    inOrder.forEach(move => {
        console.log(move);
    })
}
class Move {
    constructor(coordinates, prev = null) {
        this.coordinates = coordinates;
        this.prev = prev;
    }
}
// Example
knightMoves([0,0], [0,7]);

