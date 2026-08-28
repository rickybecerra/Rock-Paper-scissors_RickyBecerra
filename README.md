# Rock Paper Scissors

This is a basic Rock Paper Scissors mobile application for iOS and Android. The user selects Rock, Paper, or Scissors, the computer generates a random choice, and the application displays the round result while tracking both scores.

The project was created with Expo using the following command:

```bash
npx create-expo-app@latest rock-paper-scissors --template blank
```

## What is React Native?

React Native is a framework for building mobile applications with JavaScript and React. It allows the same codebase to run on iOS and Android while rendering native mobile components.

## What is Expo?

Expo is a set of tools built on top of React Native. It provides a managed development workflow and makes it easy to run and test the application on physical devices with Expo Go.

## Libraries and tools used

- **Expo SDK 54**: development platform used to run the application.
- **React 19**: library used to create the user interface and manage component state.
- **React Native 0.81**: framework used for the mobile interface.
- **React Native Safe Area Context**: handles safe areas on devices with notches and rounded screen corners.
- **Jest**: test runner used for the unit test.
- **Expo Go**: mobile app used to test the project by scanning a QR code.

## Project structure and MVC

The application follows a strict Model-View-Controller separation:

- **Model** (`models/`): contains the game rules and data objects.
  - `RockPaperScissorsManager` generates the computer choice, determines the winner, updates the score, and completes a game round.
  - `PlayerChoiceVO` represents a Rock, Paper, or Scissors choice.
  - `GameResultVO` represents the winner and the result message.
  - `ScoreVO` represents the player and computer scores.
- **View** (`screens/`): `RockPaperScissorsScreen` displays the score, result message, images, and buttons.
- **Controller** (`hooks/`): `useRockPaperScissorsWinner` passes the selected button value to the model and stores the returned values so the view can be updated. It does not contain Rock Paper Scissors rules.

## Game rules

- Rock beats Scissors.
- Paper beats Rock.
- Scissors beats Paper.
- When both choices are the same, the round is a draw.

The choices are represented with numeric values:

- `0` = Rock
- `1` = Paper
- `2` = Scissors

## UML sequence diagram

```mermaid
sequenceDiagram
    actor User
    participant Screen as RockPaperScissorsScreen
    participant Hook as useRockPaperScissorsPlayRound
    participant Manager as RockPaperScissorsManager
    participant Choice as PlayerChoiceVO
    participant Result as GameResultVO
    participant Score as ScoreVO

    User->>Screen: presses Rock, Paper, or Scissors image
    Screen->>Hook: onPlayRound(selectedValueByUser)
    Hook->>Manager: playRound(selectedValueByUser, playerScore, computerScore)
    Manager->>Manager: selection(selectedValueByUser)
    Manager->>Choice: create player choice
    Manager->>Manager: generateRandomChoice()
    Manager->>Choice: create computer choice
    Manager->>Manager: getWinner(player, computer)
    Manager->>Result: create GameResultVO
    Manager->>Manager: updateScore(playerScore, computerScore, result)
    Manager->>Score: create ScoreVO
    Manager-->>Hook: returns player, computer, result, and scores
    Hook->>Screen: updates winner text and score state
    Screen-->>User: displays the result and updated score
```

## Unit test

The project includes a Jest unit test for the main game rule:

- When the player chooses Rock and the computer chooses Scissors, the player wins.

Run the test suite with:

```bash
npm test
```

## Run the application

Install the project dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

## Run with Expo Go

1. Install **Expo Go** from the App Store or Google Play.
2. Connect the phone and computer to the same Wi-Fi network.
3. Run `npm start` in the project folder.
4. Scan the QR code shown in the terminal or Expo developer tools.
5. Open the project in Expo Go and play a round.

## Run on an emulator or simulator

For Android Studio:

```bash
npm run android
```

For an iOS simulator on macOS:

```bash
npm run ios
```

To run the project in a web browser:

```bash
npm run web
```
