import React from "react";

const Button = ({ children, onClick, type = "default", disabled = false }) => {
  return (
    <button
      className={`btn btn-${type} ${disabled ? "btn-disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
