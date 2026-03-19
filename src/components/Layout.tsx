import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Menu, X } from "lucide-react"; // Using Flame as a placeholder for a trident
import { useState } from "react";

function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { name: "Início", path: "/" },
    { name: "O Universo", path: "/universo" },
    { name: "NPCs Lendários", path: "/npcs" },
    { name: "Regras", path: "/regras" },
    { name: "Participar", path: "/participar" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <Flame className="w-8 h-8 text-divine-gold group-hover:text-heroic-flame transition-colors" />
            <span className="font-cinzel-decorative text-xl font-bold text-pearl-white">
              Entre Dois Mundos
            </span>
          </Link>

          <div className="hidden md:flex space-x-8">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative font-cinzel text-sm uppercase tracking-wider text-pearl-white hover:text-divine-gold transition-colors py-2"
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-divine-gold"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-pearl-white hover:text-divine-gold focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="w-8 h-8" />
              ) : (
                <Menu className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-deep-ocean/95 border-b border-divine-gold/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-3 rounded-md text-base font-cinzel uppercase tracking-wider ${
                      isActive
                        ? "text-divine-gold bg-white/5"
                        : "text-pearl-white hover:text-divine-gold hover:bg-white/5"
                    } transition-colors`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-deep-ocean border-t border-divine-gold/20 pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-2 mb-4">
              <Flame className="w-6 h-6 text-divine-gold" />
              <span className="font-cinzel-decorative text-lg font-bold text-pearl-white">
                Entre Dois Mundos
              </span>
            </div>
            <p className="text-sm text-pearl-white/70 text-center md:text-left font-lato">
              Um RPG de fãs no universo de Percy Jackson.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="font-cinzel text-divine-gold mb-4 uppercase tracking-wider text-sm">
              Links Rápidos
            </h3>
            <ul className="space-y-2 text-center">
              <li>
                <Link
                  to="/"
                  className="text-sm text-pearl-white/70 hover:text-divine-gold transition-colors"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/universo"
                  className="text-sm text-pearl-white/70 hover:text-divine-gold transition-colors"
                >
                  O Universo
                </Link>
              </li>
              <li>
                <Link
                  to="/npcs"
                  className="text-sm text-pearl-white/70 hover:text-divine-gold transition-colors"
                >
                  NPCs Lendários
                </Link>
              </li>
              <li>
                <Link
                  to="/regras"
                  className="text-sm text-pearl-white/70 hover:text-divine-gold transition-colors"
                >
                  Regras
                </Link>
              </li>
              <li>
                <Link
                  to="/participar"
                  className="text-sm text-pearl-white/70 hover:text-divine-gold transition-colors"
                >
                  Participar
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <p className="text-xs text-pearl-white/50 font-lato leading-relaxed max-w-xs">
              © 2026 Meio-Sangue Alerta Brasil. Todos os direitos reservados.
              <br />
              <br />
              Este é um projeto de fãs sem fins lucrativos. Os personagens
              originais da saga Percy Jackson são propriedade intelectual de
              Rick Riordan e Disney. Todos os direitos reservados aos seus
              respectivos detentores.
              <br />
              <br />
              Os personagens originais presentes neste site pertencem aos seus
              respectivos criadores dentro da comunidade Meio-Sangue Alerta
              Brasil.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
