import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navLinks = [
    {
      name: "Home",
      href: "#hero",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Skills",
      href: "#skills",
    },
    {
      name: "Experience",
      href: "#experience",
    },
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "Education",
      href: "#education",
    },
    {
      name: "Contact",
      href: "#contact",
    },
    {
      name: "Blog",
      href: "/blog",
      isRoute: true,
    },
  ];
  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/50 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#hero" className="text-xl font-bold">
          Hassen<span className="text-blue-500">.</span>
        </a>
        {/* Tech logos strip */}
        <div className="hidden md:flex items-center gap-3 opacity-80">
          {/* Simple text-logo placeholders; can be replaced with SVGs later */}
          <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-xs">
            React
          </span>
          <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-xs">
            TypeScript
          </span>
          <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-xs">
            NextJS
          </span>
          <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-xs">
            Node
          </span>
        </div>
        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                {(link as any).isRoute ? (
                  <Link
                    to={link.href}
                    className="text-sm font-medium hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className="text-sm font-medium hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-background/95 backdrop-blur-md">
          <ul className="flex flex-col items-center py-4">
            {navLinks.map((link) => (
              <li key={link.name} className="w-full">
                {(link as any).isRoute ? (
                  <Link
                    to={link.href}
                    className="block py-2 text-center text-sm font-medium hover:text-blue-500 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className="block py-2 text-center text-sm font-medium hover:text-blue-500 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
