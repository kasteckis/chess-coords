"use client";

import React, { useState } from "react";
import { useTimer } from "react-timer-hook";
import Button from "@/components/ui/Button";
import ChessBoard from "@/components/board/ChessBoard";
import StartGameDialog from "@/components/game/StartGameDialog";
import {
  getRandomChessCoordinate,
  StartGameFormValues,
  StartGameFormValuesDefault,
} from "@/lib/game";

export default function Game() {
  const [startGameDialogOpen, setStartGameDialogOpen] =
    useState<boolean>(false);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [desiredCoordinate, setDesiredCoordinate] = useState<
    string | undefined
  >(undefined);
  const [selectedCoordinate, setSelectedCoordinate] = useState<
    string | undefined
  >(undefined);
  const [wrongCoordinate, setWrongCoordinate] = useState<string | undefined>(
    undefined,
  );
  const [streak, setStreak] = useState<number>(0);
  const [gameSettings, setGameSettings] = useState<StartGameFormValues>(
    StartGameFormValuesDefault,
  );

  const { seconds, minutes, pause, restart } = useTimer({
    autoStart: false,
    expiryTimestamp: new Date(),
    onExpire: () => {
      handleGameOver();
    },
  });

  const handleStartGameDialogClose = () => {
    setStartGameDialogOpen(false);
  };

  const handleStartGameDialogOpen = () => {
    setStartGameDialogOpen(true);
  };

  const handleCoordinateClick = (coordinate: string) => () => {
    if (!gameStarted || gameOver) {
      return;
    }

    setSelectedCoordinate(coordinate);

    if (coordinate === desiredCoordinate) {
      setStreak(streak + 1);
      setDesiredCoordinate(getRandomChessCoordinate(coordinate));
    } else {
      setWrongCoordinate(coordinate);
      handleGameOver();
    }
  };

  const handleResetGame = () => {
    setGameStarted(false);
    setGameOver(false);
    setDesiredCoordinate(undefined);
    setSelectedCoordinate(undefined);
    setWrongCoordinate(undefined);
    setStreak(0);
  };

  const handleStartGame = (values: StartGameFormValues) => {
    handleResetGame();

    const now = new Date();
    now.setSeconds(now.getSeconds() + values.time);
    restart(now);

    setGameSettings(values);
    handleStartGameDialogClose();
    setGameStarted(true);
    setDesiredCoordinate(getRandomChessCoordinate());
  };

  const handleRestartGame = () => {
    handleStartGame(gameSettings);
  };

  const handleGameOver = () => {
    pause();
    setGameOver(true);
  };

  const renderPanel = () => {
    if (gameOver) {
      return (
        <>
          <h1 className="panel-title">Game Over</h1>
          <p className="panel-text">
            {wrongCoordinate ? (
              <>
                You clicked{" "}
                <strong className="text-wrong">{wrongCoordinate}</strong>, but{" "}
                <strong className="text-target">{desiredCoordinate}</strong> was
                the answer.
              </>
            ) : (
              <>
                Time is up! You were looking for{" "}
                <strong className="text-target">{desiredCoordinate}</strong>.
              </>
            )}
          </p>
          <div className="result">
            <span className="result-label">Your streak</span>
            <span className="result-value">{streak}</span>
          </div>
          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={handleRestartGame}
          >
            Restart
          </Button>
          <Button fullWidth onClick={handleResetGame}>
            Back to main page
          </Button>
        </>
      );
    }

    if (gameStarted) {
      return (
        <>
          <span className="panel-label">Find the square</span>
          <span className="target">{desiredCoordinate}</span>
          <div className="stats">
            <div className="stat">
              <span className="stat-label">Streak</span>
              <span className="stat-value">{streak}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Time left</span>
              <span className="stat-value">
                {minutes}:{String(seconds).padStart(2, "0")}
              </span>
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <h1 className="panel-title">Learn Chess Coordinates</h1>
        <p className="panel-text">
          A square name appears, you click it on the board. Keep the streak
          going until the clock runs out.
        </p>
        <Button
          variant="primary"
          size="large"
          fullWidth
          onClick={handleStartGameDialogOpen}
        >
          Start Game
        </Button>
      </>
    );
  };

  return (
    <>
      <main className="page">
        <div className="layout">
          <ChessBoard
            selectedCoordinate={selectedCoordinate}
            targetCoordinate={desiredCoordinate}
            wrongCoordinate={wrongCoordinate}
            revealed={gameOver}
            handleCoordinateClick={handleCoordinateClick}
            gameType={gameSettings.gameType}
          />
          <aside className="panel">{renderPanel()}</aside>
        </div>
      </main>
      <StartGameDialog
        open={startGameDialogOpen}
        handleClose={handleStartGameDialogClose}
        handleStartGame={handleStartGame}
      />
    </>
  );
}
