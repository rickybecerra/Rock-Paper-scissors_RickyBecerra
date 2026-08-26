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

  test('Test that the generateRandomChoice function generates all three possible choices', () => {
    //GIVEN
    const manager = RockPaperScissorsManager();
    const choices = new Set();

    //WHEN
    for (let i = 0; i < 20; i++) {
      const choice = manager.generateRandomChoice();
      choices.add(choice.choice);
    }

    //THEN
    expect(choices.has('ROCK')).toBe(true);
    expect(choices.has('PAPER')).toBe(true);
    expect(choices.has('SCISSORS')).toBe(true);
  });
});