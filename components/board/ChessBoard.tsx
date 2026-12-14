import React from "react";
import Square, { SquareHighlight } from "@/components/board/Square";
import { files, GameTypeEnum, isDarkSquare, ranks } from "@/lib/game";

interface Props {
  selectedCoordinate?: string;
  targetCoordinate?: string;
  wrongCoordinate?: string;
  revealed: boolean;
  handleCoordinateClick: (coordinate: string) => () => void;
  gameType: GameTypeEnum;
}

const ChessBoard = ({
  selectedCoordinate,
  targetCoordinate,
  wrongCoordinate,
  revealed,
  handleCoordinateClick,
  gameType,
}: Props) => {
  const isBlack = gameType === GameTypeEnum.Black;
  const orderedRanks = isBlack ? [...ranks].reverse() : ranks;
  const orderedFiles = isBlack ? [...files].reverse() : files;

  const getHighlight = (coordinate: string): SquareHighlight => {
    if (revealed) {
      if (coordinate === targetCoordinate) {
        return "target";
      }
      if (coordinate === wrongCoordinate) {
        return "wrong";
      }
      return "none";
    }

    return coordinate === selectedCoordinate ? "selected" : "none";
  };

  return (
    <div className="board">
      {orderedRanks.map((rank) => (
        <div key={rank} className="board-row">
          {orderedFiles.map((file) => {
            const coordinate = `${file}${rank}`;

            return (
              <Square
                key={coordinate}
                coordinate={coordinate}
                dark={isDarkSquare(file, rank)}
                highlight={getHighlight(coordinate)}
                showLabel={revealed}
                handleCoordinateClick={handleCoordinateClick}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default ChessBoard;
