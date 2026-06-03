
function gameBoard() {
  const row = 3;
  const column = 3;
  const board = [];
  for (let i = 0; i < row; i++) {
    board[i] = [];
    for (let j = 0; j < column; j++) {
    board[i].push(cell());
    }
    
  }
  const getBoard = () => board;
  const dropToken = (tokenRow,column, player) => {

    if(board[tokenRow][column].getValue() !== 0) return;
    board[tokenRow][column].addToken(player);
  }
  const printBoard = () => {
    const boardWithCellValue = board.map((row) =>
    row.map((cell) => cell.getValue())
  );
  console.log(boardWithCellValue);
  return boardWithCellValue;
  }
   const checkForTie = () => {
    const noPlayerIsWinner = (value) => value != 0;
    const boardWithCellValue = board.map((row) =>
    row.map((cell) => cell.getValue()));
    
  if (boardWithCellValue[0].every(noPlayerIsWinner) && boardWithCellValue[1].every(noPlayerIsWinner) && boardWithCellValue[2].every(noPlayerIsWinner)){
   console.log('1');
   return 1;
  }
 }  

      const checkRowWinner = () => {
    const  boardWithCell = board.map((row) =>
    row.map((cell) => cell.getValue())
  );
      const player1isWinner = (currentValue) => currentValue === 1;
      const player2isWinner = (currentValue) => currentValue === 2;
      let i = 0;

    let columns = {
    a:[boardWithCell[0][0], boardWithCell[1][0], boardWithCell[2][0]],
    b:[boardWithCell[0][1], boardWithCell[1][1], boardWithCell[2][1]],
    c:[boardWithCell[0][2], boardWithCell[1][2], boardWithCell[2][2]],
     }
    const columnKeys = Object.keys(columns);
     for (const ckey of columnKeys) {
    if (columns[ckey].every(player1isWinner) === true) {
                      console.log('player1won');
     return 1
  };
      if (columns[ckey].every(player2isWinner) === true) {
              console.log('player2won');
    return  2
  };
} 

    let diagonal = {
    a:[boardWithCell[0][0], boardWithCell[1][1], boardWithCell[2][2]],
    b:[boardWithCell[0][2], boardWithCell[1][1], boardWithCell[2][0]],
    }
    const diagonalKeys = Object.keys(diagonal);
      for (const dkey of diagonalKeys) { 
  if (diagonal[dkey].every(player1isWinner) === true) {
          console.log('player1won');
    return 1
  };
    if (diagonal[dkey].every(player2isWinner) === true) {
            console.log('player2won');
    return 2
  };
}

      for (i = 0; i < row; i++) {
     if (boardWithCell[i].every(player1isWinner) === true){
               console.log('player1won');
     return  1
    }
     if (boardWithCell[i].every(player2isWinner) === true){
      console.log('player2won');
      return 2
    }
      }

  }
   
   return { getBoard, dropToken, printBoard, checkRowWinner, checkForTie };

}
 function cell() {
  let value = 0;
   const addToken = (player) => {
     value = player;
   };
   const getValue = () => value;

   return {
    addToken,
    getValue,
   }
 }

 function gameController(
  playerOneName = 'player One',
  playerTwoName = 'player Two',

 ) {
  const board = gameBoard();
  const players = [
    {
      name: playerOneName,
      token: 1,
    },
    {
      name: playerTwoName,
      token: 2,
    }
  ];

  let activePlayer = players[0];
  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;
  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn.`);
  }
  const playRound = (row,column) => {
    console.log(
      `Dropping ${getActivePlayer().name}'s token into column ${column} and row ${row}...`
    );
    board.dropToken((row), column, getActivePlayer().token);
    let winner = board.checkRowWinner();
    let gameWinner = 0;
    let a = board.checkForTie();
    console.log("winner =", winner);
    console.log("a =", a);
    if(winner === 1) {
      gameWinner = 1;
      return
    }
    if(winner === 2) {
      gameWinner = 2;
      return
    }
    if(a === 1 && gameWinner === 0) {
      console.log('its a tie')
      return
    }
 
    
  // Initial play game message
   switchPlayerTurn();
   printNewRound();

  };
  // For the console version, we will only use playRound, but we will need
  // getActivePlayer for the UI version, so I'm revealing it now
  return {
    playRound,
    getActivePlayer,
  };
}
const game = gameController();
game.playRound(0, 0);
game.playRound(0, 2);
game.playRound(0, 1);
game.playRound(1, 0);
game.playRound(1, 2);
game.playRound(2, 1);
game.playRound(1, 1);
game.playRound(2, 2);
game.playRound(2, 0);
