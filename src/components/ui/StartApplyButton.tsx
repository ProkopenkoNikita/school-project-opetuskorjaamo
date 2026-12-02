import { Link } from "react-router-dom";

type StartApplyButtonProps = {
  className?: string;
};

export function StartApplyButton({className = "",}: StartApplyButtonProps) {
  return (
    <Link
      to="/apply"
      className={`inline-flex items-center justify-center bg-blue-600 text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 active:bg-blue-800 transition shadow-sm ${className}`}
    >
      Aloita hakemus
    </Link>
  );
}