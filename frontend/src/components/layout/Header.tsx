import {Link} from 'react-router-dom';
import {StartApplyButton} from "../ui/StartApplyButton.tsx";
import {useState} from "react";
import {BurgerButton} from "../ui/BurgerButton.tsx";
import {SskkyLogo} from "../ui/SskkyLogo.tsx";

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <header className="w-full flex items-center px-8 py-4 bg-white border-b border-gray-200 shadow-sm">
      <Link
        to="/"
        className=" font-bold text-blue-900 tracking-wider hover:opacity-80 transition"
      >
        <SskkyLogo variant="color" className="h-7 min-[425px]:h-10 w-auto lg:h-12"/>
      </Link>
      <div className="ml-auto flex items-center gap-4 lg:gap-8">
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 font-medium text-gray-600">
          <Link
            to="/termspage"
            className="hover:text-blue-600 transition"
          >
            Palveluehdot
          </Link>
        </nav>
        <StartApplyButton className="hidden md:inline-flex" />
      </div>
      <BurgerButton
        isOpen={isOpen}
        onClick={()=> setIsOpen(prev => !prev)}
      />
      {isOpen &&(
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 top-[97px] z-40 bg-slate-900/20"
          />

          <nav className="absolute left-3 right-3 top-28 z-50 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">

            <a
              href="/termspage"
              onClick={() => setIsOpen(false)}
              className="flex h-14 items-center justify-between px-3 font-medium"
            >
              Palveluehdot
            </a>

            <div className="mx-2 h-px bg-gray-100" />
            <StartApplyButton className="flex md:hidden"/>
          </nav>
        </>
      )}
    </header>
  );
}
