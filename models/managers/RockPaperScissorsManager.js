const PlayerChoiceVO = require('../valueobjects/PlayerChoiceVO');
const GameResultVO = require('../valueobjects/GameResultVO');
const ScoreVO = require('../valueobjects/ScoreVO');

const RockPaperScissorsManager = () =>{
    function generateRandomChoice() {
        const randomIndex = Math.floor(Math.random() * 3);
        return selection(randomIndex);
    }

    function selection(value) {
        if (value >= 0 && value <= 2){
            if (value === 0){
                return new PlayerChoiceVO(value, 'ROCK');
            }
            else if(value === 1){
                return new PlayerChoiceVO(value, 'PAPER');
            }
            else 
                return new PlayerChoiceVO(value, 'SCISSORS');
        }
        else
            return null;
        //throw new Error('Invalid selection index');
    }

    function createWinner(winnerValue, winnerText) {
        return new GameResultVO(winnerValue, winnerText);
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

    function updateScore(playerScore, computerScore, result) {
        if (result.winnerValue === 1) {
            playerScore++;
        } else if (result.winnerValue === 2) {
            computerScore++;
        }
        return new ScoreVO(playerScore, computerScore);
    }
    function playRound(valueSelectedByUser, playerScore, computerScore) {
        const player = selection(valueSelectedByUser);
        const computer = generateRandomChoice();
        const result = getWinner(player, computer);
        const scores = updateScore(playerScore, computerScore, result);

    return { player, 
        computer, 
        result, 
        scores };
  }

    return { getWinner, 
        generateRandomChoice, 
        selection, 
        updateScore, 
        playRound };
};

module.exports = RockPaperScissorsManager;