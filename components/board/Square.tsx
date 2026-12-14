import React from "react";

export type SquareHighlight = "none" | "selected" | "target" | "wrong";

interface Props {
  coordinate: string;
  dark: boolean;
  highlight: SquareHighlight;
  showLabel: boolean;
  handleCoordinateClick: (coordinate: string) => () => void;
}

const Square = ({
  coordinate,
  dark,
  highlight,
  showLabel,
  handleCoordinateClick,
}: Props) => {
  const classes = [
    "square",
    dark ? "square-dark" : "square-light",
    highlight !== "none" ? `square-${highlight}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} onClick={handleCoordinateClick(coordinate)}>
      {showLabel && (
        <span className="square-label">{coordinate.toLowerCase()}</span>
      )}
    </div>
  );
};

export default Square;
