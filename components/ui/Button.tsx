import React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "medium" | "large";
  fullWidth?: boolean;
}

const Button = ({
  variant = "secondary",
  size = "medium",
  fullWidth = false,
  className = "",
  type = "button",
  ...rest
}: Props) => {
  const classes = [
    "btn",
    `btn-${variant}`,
    `btn-${size}`,
    fullWidth ? "btn-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={classes} {...rest} />;
};

export default Button;
