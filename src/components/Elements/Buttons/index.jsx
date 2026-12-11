import { useState, useRef } from "react";
import { useClickOutside } from "../../../hooks/useClickOutside";

const SIZES = {
  sm: {
    button: "px-3 py-1.5 text-xs",
    textGap: "mr-1.5",
  },
  md: {
    button: "px-4 py-2 text-sm",
    textGap: "mr-2",
  },
  lg: {
    button: "px-6 py-3 text-base",
    textGap: "mr-2.5",
  },
  responsive: {
    button:
      "px-3 py-2 text-xs xl:px-5 xl:py-2.5 xl:text-sm min-[2560px]:px-7 min-[2560px]:py-3.5 min-[2560px]:text-base min-[3840px]:px-9 min-[3840px]:py-4 min-[3840px]:text-lg",
    textGap: "mr-1.5 xl:mr-2 min-[2560px]:mr-2.5 min-[3840px]:mr-3",
  },
};

function Button(props) {
  const {
    text,
    icon,
    onClick,
    size = "sm",
    expandOnHover = false,
    variant = "primary",
    className = "",
    type = "button",
    ...rest
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const buttonRef = useRef(null);
  const lastPointerType = useRef("mouse");
  const selectedSize = SIZES[size] || SIZES.sm;

  const isActive = isHovered || isExpanded;

  useClickOutside(buttonRef, isExpanded, () => setIsExpanded(false));

  const handlePointerDown = (e) => {
    lastPointerType.current = e.pointerType;
    setIsPressed(true);
  };

  const handlePointerUp = () => {
    setIsPressed(false);
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === "mouse") {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = (e) => {
    setIsPressed(false);
    if (e.pointerType === "mouse") {
      setIsHovered(false);
    }
  };

  const handleClick = (e) => {
    if (expandOnHover && lastPointerType.current === "touch" && !isExpanded) {
      e.preventDefault();
      setIsExpanded(true);
      return;
    }

    onClick?.(e);
  };

  const brutalistBase =
    "flex items-center justify-end rounded-full border-2 border-black font-bold cursor-pointer touch-manipulation select-none transition-all duration-150";

  const pressStyles = isPressed
    ? "translate-x-[2px] translate-y-[2px] shadow-none"
    : "shadow-[3px_3px_0px_0px_#181818]";

  const variantColors =
    variant === "primary"
      ? "bg-yellow-300 text-black hover:bg-yellow-400"
      : isActive
        ? "bg-black text-white"
        : "bg-white text-black";

  const textStyles = expandOnHover
    ? isActive
      ? `max-w-xs opacity-100 ${selectedSize.textGap}`
      : "max-w-0 opacity-0 mr-0"
    : icon
      ? selectedSize.textGap
      : "";

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`${brutalistBase} ${pressStyles} ${selectedSize.button} ${variantColors} ${className}`.trim()}
      {...rest}
    >
      {text && (
        <span
          className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${textStyles}`}
        >
          {text}
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
    </button>
  );
}

export default Button;
