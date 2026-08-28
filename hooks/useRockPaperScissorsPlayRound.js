import { useState } from 'react';
import RockPaperScissorsManager from '../models/managers/RockPaperScissorsManager';

const useRockPaperScissorsPlayRound = () => {
    const [playerScore, setPlayerScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);
    const [winnerText, setWinnerText] = useState('');
    const manager = RockPaperScissorsManager();
    
    function onPlayRound(valueSelectedByUser) {
    const round = manager.playRound(valueSelectedByUser,playerScore,computerScore);

    setWinnerText(round.result.winnerText);
    setPlayerScore(round.scores.playerScore);
    setComputerScore(round.scores.computerScore);
    };

    return { playerScore, 
        computerScore, 
        winnerText, 
        onPlayRound };
};

export default useRockPaperScissorsPlayRound;


