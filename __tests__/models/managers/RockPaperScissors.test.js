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

  test('When player (user) chooses paper and computer chooses scissors, computer wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(1); // PAPER
    const computer = manager.selection(2); // SCISSORS

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(2);
    expect(result.winnerText).toBe('You lose!');
  });

  test('When player (user) chooses scissors and computer chooses scissors, draw', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(2); // scissors
    const computer = manager.selection(2); // SCISSORS

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(0);
    expect(result.winnerText).toBe('Draw');
  });

  test('When player (user) chooses rock and computer chooses paper, computer wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(0); // ROCK
    const computer = manager.selection(1); // PAPER

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(2);
    expect(result.winnerText).toBe('You lose!');
  });

  test('When player (user) chooses rock and computer chooses rock, draw', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(0); // ROCK
    const computer = manager.selection(0); // ROCK

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(0);
    expect(result.winnerText).toBe('Draw');
  });

  test('When player (user) chooses scissors and computer chooses paper, player wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(2); // SCISSORS
    const computer = manager.selection(1); // PAPER

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(1);
    expect(result.winnerText).toBe('You win!');
  });

  test('When player (user) chooses paper and computer chooses rock, player wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(1); // PAPER
    const computer = manager.selection(0); // ROCK

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(1);
    expect(result.winnerText).toBe('You win!');
  });

  test('When player (user) chooses paper and computer chooses paper, draw', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(1); // PAPER
    const computer = manager.selection(1); // PAPER

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(0);
    expect(result.winnerText).toBe('Draw');
  });

  test('When player (user) chooses scissors and computer chooses rock, computer wins', () => {

    //GIVEN
    const manager = RockPaperScissorsManager();
    const player = manager.selection(2); // SCISSORS
    const computer = manager.selection(0); // ROCK

    //WHEN
    const result = manager.getWinner(player, computer);

    //THEN
    expect(result.winnerValue).toBe(2);
    expect(result.winnerText).toBe('You lose!');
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