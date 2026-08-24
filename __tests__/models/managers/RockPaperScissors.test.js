const RockPaperScissorsVO = require('../../../models/valueobjects/RockPaperScissorsVO');
const RockPaperScissorsManager = require('../../../models/managers/RockPaperScissorsManager');

describe('RockPaperScissorsManager', () => {
  test('When player 1(user) chooses rock and player 2(randomizer) chooses scissors, player 1 wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player1 = manager.getSelection(0); // ROCK
    const player2 = manager.getSelection(2); // SCISSORS

    //WHEN
    const result = manager.getWinner(player1, player2);

    //THEN
    expect(result.value).toBe(1);
    expect(result.choice).toBe('Player 1 wins');
  });
});