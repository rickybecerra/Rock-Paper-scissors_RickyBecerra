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

    function getWinner(player, computer) {
        if (player.choice === computer.choice) {
            return createWinner(0, 'Draw');
        }

        if (
            (player.choice === 'ROCK' && computer.choice === 'SCISSORS') ||
            (player.choice === 'PAPER' && computer.choice === 'ROCK') ||
            (player.choice === 'SCISSORS' && computer.choice === 'PAPER')
        ) {
            return createWinner(1, "You win!");
        } else {
            return createWinner(2, "You lose!");
        }
    }

    return { getWinner, getRandomChoice, getSelection };
};

module.exports = RockPaperScissorsManager;