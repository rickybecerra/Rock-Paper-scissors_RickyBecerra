const RockPaperScissorsVO = require('../valueobjects/RockPaperScissorsVO');

const RockPaperScissorsManager = () =>{
    function getRandomChoice() {
        const randomIndex = Math.floor(Math.random() * 3);
        return getSelection(randomIndex);
    }

    function getSelection(value) {
        if (value >= 0 && value <= 2){
            if (value === 0){
                return new RockPaperScissorsVO(value, 'ROCK');
            }
            else if(value === 1){
                return new RockPaperScissorsVO(value, 'PAPER');
            }
            else 
                return new RockPaperScissorsVO(value, 'SCISSORS');
        }
        else
            return ('there is a problem in the random number function')

    }

    function createWinner(value, winner) {
        return new RockPaperScissorsVO(value, winner);
    }

    function getWinner(player1, player2) {
        if (player1.choice === player2.choice) {
            return createWinner(0, 'DRAW');
        }

        if (
            (player1.choice === 'ROCK' && player2.choice === 'SCISSORS') ||
            (player1.choice === 'PAPER' && player2.choice === 'ROCK') ||
            (player1.choice === 'SCISSORS' && player2.choice === 'PAPER')
        ) {
            return createWinner(1, "Player 1 wins");
        } else {
            return createWinner(2, "Player 2 wins");
        }
    }

    return { getWinner, getRandomChoice, getSelection };
};

module.exports = RockPaperScissorsManager;