import "./Button.css";

function Button({
  children,
  variant = "primary",
  size = "medium",
  onClick,
  disabled = false
}) {
  return (
    <button
      className={`btn ${variant} ${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;