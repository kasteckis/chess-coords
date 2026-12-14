export enum GameTypeEnum {
  White = "white",
  Black = "black",
}

export interface StartGameFormValues {
  gameType: GameTypeEnum;
  time: number;
}

export const StartGameFormValuesDefault: StartGameFormValues = {
  gameType: GameTypeEnum.White,
  time: 60,
};

export const files = ["A", "B", "C", "D", "E", "F", "G", "H"];
export const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

export const chessCoordinates = ranks.flatMap((rank) =>
  files.map((file) => `${file}${rank}`),
);

export const isDarkSquare = (file: string, rank: number): boolean =>
  (files.indexOf(file) + rank) % 2 === 1;

export const getRandomChessCoordinate = (
  previousCoordinate: string | null = null,
): string => {
  const candidates = chessCoordinates.filter(
    (coordinate) => coordinate !== previousCoordinate,
  );

  return candidates[Math.floor(Math.random() * candidates.length)];
};
