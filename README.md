# Tic Tac Toe

LIVE PREVIEW https://thony1337.github.io/Project-tic-tac-toe/

A simple two-player Tic Tac Toe game built with vanilla JavaScript, HTML, and CSS. Players enter their names, then take turns clicking the board to place their mark until someone wins or the game ends in a tie.

Features


* Two-player local gameplay (no AI opponent)
* Custom player names entered before the game starts
* Win detection for rows, columns, and both diagonals
* Tie detection when the board fills up with no winner
* "New Game" button to reset the board without reloading the page
* Game logic built with the factory/module pattern (no classes, no global state leaks

# How It Works

The game logic in main.js is organized into a few factory functions:


* cell() — represents a single square on the board; stores its value (0 empty, 1 for Player 1, 2 for Player 2).
* gameBoard() — builds the 3x3 grid of cells and exposes methods to place a token, print the board, and check for a winner or tie.
* gameController() — manages the two players, tracks whose turn it is, and drives a round of play.
* ScreenController() — connects the game logic to the DOM: renders the board as buttons, updates the turn/result message, and wires up click and "New Game" events.


When the player-name form is submitted, ScreenController() swaps out the form for the game board and starts the match.

# Built With


* HTML5
* CSS3 (CSS Grid for the board layout)
* Vanilla JavaScript (ES6 factory functions / module pattern)
