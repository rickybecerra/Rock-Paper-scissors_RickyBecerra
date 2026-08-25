import { useState } from 'react';
import RockPaperScissorsManager from '../models/managers/RockPaperScissorsManager';
import RockPaperScissorVO from '../models/valueobjects/RockPaperScissorsVO';

const useRockPaperScissorsWinner = () => {
    const [playerScore, setPlayerScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);
    const [winner, setWinner] = useState(null);
    const manager = RockPaperScissorsManager();
    
    const determineWinner = (valueSelectedByUser) => {
        const player = manager.getSelection(valueSelectedByUser);
        const computer = manager.getRandomChoice();
        const result = manager.getWinner(player, computer);
        setWinner(result);

        

        if (result.value === 1) {
            setPlayerScore(playerScore => playerScore + 1);
        } else if (result.value === 2) {
            setComputerScore(computerScore => computerScore + 1);
        }

    };

    return { winner, determineWinner, playerScore, computerScore, setPlayerScore, setComputerScore, setWinner };
};

export default useRockPaperScissorsWinner;


