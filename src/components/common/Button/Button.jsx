
import { Link } from "react-router";

function Button({
  children,
  to,
  variant = "primary",
  className = "",
}) {
  const variants = {
    primary:
      "bg-[#6425ff] text-white hover:bg-[#5218df]",

    secondary:
      "bg-gray-100 text-gray-700 hover:bg-gray-200",

    outline:
      "border border-gray-200 text-gray-700 hover:bg-gray-50",

    danger:
      "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <Link
      to={to}
      className={`
        inline-flex items-center justify-center
        rounded-xl px-4 py-2.5
        text-sm font-medium
        transition-colors duration-200
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </Link>
  );
}

export default Button;

