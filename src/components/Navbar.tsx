import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="flex gap-0.5">
              <span className="w-2 h-2 rounded-full bg-google-blue group-hover:animate-float" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 rounded-full bg-google-red group-hover:animate-float" style={{ animationDelay: "100ms" }} />
              <span className="w-2 h-2 rounded-full bg-google-yellow group-hover:animate-float" style={{ animationDelay: "200ms" }} />
              <span className="w-2 h-2 rounded-full bg-google-green group-hover:animate-float" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="font-display text-xl font-medium text-foreground">Portfolio</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-muted-foreground hover:text-foreground transition-colors font-medium group"
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 ${
                    index % 4 === 0
                      ? "bg-google-blue"
                      : index % 4 === 1
                      ? "bg-google-red"
                      : index % 4 === 2
                      ? "bg-google-yellow"
                      : "bg-google-green"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 animate-slide-up">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`block py-3 text-lg font-medium transition-colors ${
                  index % 4 === 0
                    ? "text-google-blue"
                    : index % 4 === 1
                    ? "text-google-red"
                    : index % 4 === 2
                    ? "text-google-yellow"
                    : "text-google-green"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
