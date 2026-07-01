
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

    if(board[tokenRow][column].getValue() !== 0) return false;

    board[tokenRow][column].addToken(player);
    return true;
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
}
 function gameController(
  playerOneName = 'player One',
  playerTwoName = 'player Two',

 ) {
  let gameWinner = 0;
  const getGameWinner = () => gameWinner;
  const board = gameBoard();
  const getTie = () => board.checkForTie();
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
  const tokenPlaced = board.dropToken(row, column, getActivePlayer().token);

  if (!tokenPlaced) {
  return;
}  
  if (gameWinner !== 0) {
  return;
}
    console.log(
      `Dropping ${getActivePlayer().name}'s token into column ${column} and row ${row}...`
    );
    board.dropToken((row), column, getActivePlayer().token);


    let a = board.checkForTie();
    let winner = board.checkRowWinner();
    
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
    getBoard: board.getBoard,
    getGameWinner,
    getTie,
  };
}
const gameControl = gameController();

function ScreenController() {
 
  let game = gameController();
  const playerTurnDiv = document.createElement('h1');

  playerTurnDiv.classList.add('turn');
  container.appendChild(playerTurnDiv);
  const boardDiv = document.createElement('div');

  boardDiv.classList.add('board');
  container.appendChild(boardDiv);
  container.removeChild(playerForm);

  const newGame = document.createElement('button');
  newGame.classList.add('newGame');
  newGame.textContent = 'New Game';
  newGame.addEventListener('click', () => {
    game = gameController();
    updateScreen();
  })
  container.appendChild(newGame);


  const updateScreen = () => {

    boardDiv.textContent = "";
    const board = game.getBoard();
    const winner = game.getGameWinner();
    const tie = game.getTie();
    const activePlayer = game.getActivePlayer();
    if(activePlayer.name === 'player One'){ 
    playerTurnDiv.textContent = p1Input.value + `'s`+ ' '+ 'turn';
    }
    if(activePlayer.name === 'player Two'){ 
    playerTurnDiv.textContent = p2Input.value + `'s`+ ' '+ 'turn';
    }
    if(winner === 1) {
      playerTurnDiv.textContent = p1Input.value + ' ' + `Won`;
    }
    if(winner === 2) {
      playerTurnDiv.textContent = p2Input.value + ' ' + `Won`;
    }
    if(winner === 0 && tie === 1) {
      playerTurnDiv.textContent = `It's a tie`;
    }
    board.forEach((row, rowindex) => {
      row.forEach((cell, index) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = index;''
        cellButton.dataset.row = rowindex;
          if (cell.getValue() === 1){
            cellButton.textContent = 'X';
          };
          if (cell.getValue() === 2){
            cellButton.textContent = 'O';
          }

        boardDiv.appendChild(cellButton);
      })
    })
    
  }

  function clickHandlerBoard(e) {
    const selectedColumn = e.target.dataset.column;
    const selectedRow = e.target.dataset.row;

    if(!selectedColumn) return;

    if(game.getGameWinner() !== 0 || game.getTie() === 1) {
    return;
  }
    
    game.playRound(selectedRow, selectedColumn);
    updateScreen();
  }
  boardDiv.addEventListener("click", clickHandlerBoard);
  
  updateScreen();
  console.log(p1Input.value)
}




const container = document.querySelector('.container');
const playerForm = document.querySelector('.userForm');
const p1Input = document.querySelector('.player1');
const p2Input = document.querySelector('.player2');

playerForm.addEventListener('submit', function(event){
  event.preventDefault();
  const players  = {
    player1: p1Input.value,
    player2: p2Input.value,
  };
  ScreenController();
  console.log(players);
})


