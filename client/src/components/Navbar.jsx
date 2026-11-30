
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

const navLinks = [
  { name: "Home", href: "#home" },
   { name: "Categories", href: "#categories" },
  { name: "Courses", href: "#courses" },
  { name: "About Us", href: "#about" },
  { name:"Reviews" , href :"#testimonials"},
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="scroll-mt-24 sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <SchoolOutlinedIcon />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              IT Solution
            </h1>
            <p className="text-xs text-slate-500">
              Learn. Build. Grow.
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-medium text-slate-600 transition hover:text-blue-700"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <a
            href="#courses"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Explore Courses
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-slate-600 hover:text-blue-700"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#courses"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-blue-700 px-5 py-3 text-center font-semibold text-white"
            >
              Explore Courses
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;