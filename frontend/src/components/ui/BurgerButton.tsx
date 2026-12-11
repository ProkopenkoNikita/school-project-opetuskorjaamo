
type BurgerButtonProps = {
  isOpen: boolean;
  onClick: () => void;
};

export function BurgerButton({ isOpen, onClick }: BurgerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className={`cursor-pointer md:hidden relative grid size-16 place-items-center rounded-xl border border-gray-200 bg-white text-slate-800 transition-all duration-300 hover:bg-gray-100 ${
        isOpen ? "rounded-full" : ""
      }`}
    >
      <span
        className={`absolute flex w-7 flex-col gap-[6px] transition duration-500 ease-in-out ${
          isOpen
            ? "rotate-90 scale-50 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
      >
        <span className="h-[3px] w-full rounded-full bg-slate-900" />
        <span className="h-[3px] w-full rounded-full bg-slate-900" />
        <span className="h-[3px] w-full rounded-full bg-slate-900" />
      </span>

      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={`absolute size-10 transition duration-500 ease-in-out ${
          isOpen
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-50 opacity-0"
        }`}
      >
        <path
          d="M30 5a14 14 0 0 0-15 18L6 32a6 6 0 0 0 9 9l9-9A14 14 0 0 0 42 17l-9 9-10-10 7-11Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
