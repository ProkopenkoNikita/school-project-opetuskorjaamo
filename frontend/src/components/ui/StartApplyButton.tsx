import {Link} from "react-router-dom";
import type {ReactNode} from "react";

type StartApplyButtonProps = {
  children?: ReactNode
  to?: string
  onClick?: () => void
  className?: string;
};

export function StartApplyButton({
                                   children = "Aloita hakemus",
                                   to = "/termspage",
                                   onClick,
                                   className = "",
                                 }: StartApplyButtonProps) {

  const styles = `items-center justify-center bg-blue-600 text-white px-5 py-2.5 rounded-md font-semibold text-base hover:bg-blue-700 active:bg-blue-800 transition shadow-sm ${className}`

  if (onClick) {
    return (
      <button
        type='button'
        onClick={onClick}
        className={styles}
      >
        {children}
      </button>
    )
  }

  return (
    <Link
      to={to}
      className={styles}
    >
      {children}
    </Link>
  );
}