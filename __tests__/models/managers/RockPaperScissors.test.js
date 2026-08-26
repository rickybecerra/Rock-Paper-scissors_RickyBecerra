const PlayerChoiceVO = require('../../../models/valueobjects/PlayerChoiceVO');
const RockPaperScissorsManager = require('../../../models/managers/RockPaperScissorsManager');

describe('RockPaperScissorsManager', () => {
  test('When player (user) chooses rock and computer chooses scissors, player wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(0); // ROCK
    const computer = manager.selection(2); // SCISSORS

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(1);
    expect(result.winnerText).toBe('You win!');
  });
});