import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useClickOutside } from "../../../hooks/useClickOutside";

const SIZES = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
  responsive: "text-xs xl:text-sm min-[2560px]:text-base",
};

function NavLink(props) {
  const {
    tag,
    label,
    href,
    dropdown,
    textSize,
    isSubItem = false,
    onNavigate,
  } = props;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const selectedSize = SIZES[textSize] || SIZES.md;
  const hasDropdown = dropdown && dropdown.length > 0;

  useClickOutside(dropdownRef, isDropdownOpen, () => setIsDropdownOpen(false));

  const linkClasses = isSubItem
    ? "flex w-full items-center justify-between gap-6 px-4 py-2.5 font-semibold text-black transition-colors hover:bg-slate-200"
    : "inline-flex items-center gap-1 px-2 py-2 font-bold text-black transition-colors hover:text-slate-500 xl:px-2.5";

  const handleLinkClick = (e) => {
    setIsDropdownOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const handleToggleDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDropdownOpen((prev) => !prev);
  };

  return (
    <li
      ref={dropdownRef}
      onPointerLeave={(e) => {
        if (hasDropdown && e.pointerType === "mouse") {
          setIsDropdownOpen(false);
        }
      }}
      className={isSubItem ? "w-full" : "group relative"}
    >
      <div
        className={
          isSubItem
            ? "flex w-full items-center"
            : "flex items-center justify-between lg:inline-flex lg:justify-start"
        }
      >
        <Link
          to={href}
          onClick={handleLinkClick}
          className={`${selectedSize} ${linkClasses}`}
        >
          <span>{label}</span>
          {tag && (
            <span className="text-xs font-normal text-gray-500">{tag}</span>
          )}
        </Link>

        {hasDropdown && (
          <button
            type="button"
            onClick={handleToggleDropdown}
            aria-expanded={isDropdownOpen}
            aria-label={`Toggle ${label} submenu`}
            className="-ml-1.5 p-2 text-black hover:text-slate-500 lg:p-1"
          >
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 20 20"
              fill="currentColor"
              className={`h-4 w-4 transition-transform duration-200 lg:group-hover:rotate-180 ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      {hasDropdown && (
        <div
          className={`z-50 transition-all duration-150 lg:absolute lg:left-0 lg:top-full lg:min-w-64 lg:pt-3 ${
            isDropdownOpen
              ? "block opacity-100 lg:visible"
              : "hidden opacity-0 lg:pointer-events-none lg:block lg:invisible lg:group-hover:pointer-events-auto lg:group-hover:visible lg:group-hover:opacity-100"
          }`}
        >
          <ul className="overflow-hidden rounded-2xl border-2 font-semibold border-black bg-white">
            {dropdown.map((subItem) => (
              <NavLink
                key={subItem.href}
                label={subItem.label}
                tag={subItem.tag}
                href={subItem.href}
                textSize={textSize}
                isSubItem
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export default NavLink;
