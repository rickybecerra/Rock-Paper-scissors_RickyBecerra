const RockPaperScissorsVO = require('../../../models/valueobjects/RockPaperScissorsVO');
const RockPaperScissorsManager = require('../../../models/managers/RockPaperScissorsManager');

describe('RockPaperScissorsManager', () => {
  test('When player (user) chooses rock and computer chooses scissors, player wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.getSelection(0); // ROCK
    const computer = manager.getSelection(2); // SCISSORS

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.value).toBe(1);
    expect(result.choice).toBe('You win!');
  });
});