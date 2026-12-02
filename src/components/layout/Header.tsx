import { Link } from 'react-router-dom';
import {StartApplyButton} from "../ui/StartApplyButton.tsx";

export function Header() {
  return (
    <header className="w-full flex items-center px-8 py-4 bg-white border-b border-gray-200 shadow-sm">
      <Link to="/" className="text-xl font-bold text-blue-900 tracking-wider hover:opacity-80 transition">
        AMMATTIOPISTO
      </Link>
      <div className="ml-auto flex items-center gap-8">
        <nav className="hidden md:flex items-center gap-6 font-medium text-gray-600">
          <Link to="/termspage" className="hover:text-blue-600 transition">
            Palveluehdot
          </Link>
          <Link to="/application" className="hover:text-blue-600 transition">
            Hakemus
          </Link>
        </nav>
        <StartApplyButton/>
      </div>
    </header>
  );
}
