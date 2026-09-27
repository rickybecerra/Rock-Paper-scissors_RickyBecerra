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

  test.each([[0, 'ROCK'], [0.5, 'PAPER'], [0.999, 'SCISSORS']])(
    'generateRandomChoice maps random value %s to %s', (random, expected) => {
      const randomSpy = jest.spyOn(Math, 'random').mockReturnValue(random);
      try {
        expect(RockPaperScissorsManager().generateRandomChoice().choice).toBe(expected);
      } finally {
        randomSpy.mockRestore();
      }
    }
  );

  test.each([[-1, null], [0, 'ROCK'], [2, 'SCISSORS'], [3, null]])(
    'selection handles boundary value %s', (value, expected) => {
      const choice = RockPaperScissorsManager().selection(value);
      expect(choice ? choice.choice : null).toBe(expected);
    }
  );

  test.each([[1, 3, 2], [2, 2, 3], [0, 2, 2]])(
    'updateScore handles result %s', (winnerValue, expectedPlayer, expectedComputer) => {
      const score = RockPaperScissorsManager().updateScore(2, 2, { winnerValue });
      expect(score.playerScore).toBe(expectedPlayer);
      expect(score.computerScore).toBe(expectedComputer);
    }
  );

  test.each([[0, 2, 1, 4, 4], [1, 2, 2, 3, 5], [2, 2, 0, 3, 4]])(
    'playRound combines selection, outcome and score', (choice, random, winner, player, computer) => {
      const randomSpy = jest.spyOn(Math, 'random').mockReturnValue(random / 3);
      try {
        const round = RockPaperScissorsManager().playRound(choice, 3, 4);
        expect(round.player.value).toBe(choice);
        expect(round.computer.value).toBe(random);
        expect(round.result.winnerValue).toBe(winner);
        expect(round.scores.playerScore).toBe(player);
        expect(round.scores.computerScore).toBe(computer);
      } finally {
        randomSpy.mockRestore();
      }
    }
  );
});
