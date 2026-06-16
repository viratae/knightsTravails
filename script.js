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
        return (x > 0 && y > 0 && x <= 7 && y <= 7);
    })
    return validMoves;
}
let parents = {

}
// Prev doesn't work because it shouldn't just be adding whatever it searched before. It needs to add what discovered it
// Needs to be when you push to queue...
function knightMoves([x1,y1], [x2,y2]) {
    let queue = [];
    let visited = [];
    let parentMove = null;
    const firstMove = new Move([x1,y1]);
    queue.push(firstMove);
    while(queue.length != 0) {
        let currentMove = queue.shift();
        // currentMove.prev = parentMove;
        if(currentMove.coordinates[0] == x2 && currentMove.coordinates[1] == y2) {
            console.log("You have reached the goal square");
            announceMoves(currentMove);
            return;
        }
        visited.push(currentMove);
        // parentMove = currentMove;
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
knightMoves([0,0], [7,7]);

// MY IDEAS

// Create an array of visited coordinates
// When visiting a vertice, queue up it's neighbors using getMoves(). Check that it has not already been visited

// NEXT: How to retrace the path?
// Maybe make a node.prev? but not sure how well it would work
