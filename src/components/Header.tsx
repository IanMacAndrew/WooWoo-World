import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Consulting", href: "/enquiry/consulting" },
  { label: "Training", href: "/enquiry/training" },
  { label: "Investors", href: "/investors" },
];

const BookACallButton = ({ onClick, className = "" }: { onClick?: () => void; className?: string }) => (
  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={className}>
    <Link
      to="/enquiry/consulting"
      onClick={onClick}
      className="inline-block bg-red-600 text-white font-semibold px-5 py-2.5 rounded-md hover:bg-red-700 active:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors cursor-pointer"
    >
      Book a Call
    </Link>
  </motion.div>
);

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 sm:px-6">
        <Link to="/" className="text-lg sm:text-xl font-bold text-foreground tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md">
          WooWoo<span className="text-gold">World</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="px-3 py-2 text-sm text-foreground/80 hover:text-olive focus:text-olive focus:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors rounded-lg hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}
          <BookACallButton className="ml-2" />
        </nav>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
          <BookACallButton />
          <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center min-h-11 min-w-11 p-2 text-olive hover:bg-secondary hover:text-gold-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile fullscreen overlay */}
      {open && (
        <div className="fixed inset-0 top-16 bg-background z-40 md:hidden overflow-y-auto">
          <nav className="flex flex-col p-4 sm:p-6 gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-lg text-olive hover:bg-secondary hover:text-gold-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <BookACallButton onClick={() => setOpen(false)} className="mt-4 px-4" />
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
