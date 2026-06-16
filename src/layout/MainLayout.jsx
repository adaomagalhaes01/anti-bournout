import React, { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Sobre', href: '#sobre' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Placeholder - Typographic if image missing */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/src/assets/logo.jpeg" alt="Consultório Anti Burnout" className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-brand-text hover:text-brand-gold transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#agendar" className="bg-brand-dark text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-natural transition-colors shadow-sm hover:shadow-md">
              Marcar Consulta
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-brand-dark" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-brand-text py-2 border-b border-gray-50"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#agendar" 
            onClick={() => setIsOpen(false)}
            className="mt-4 bg-brand-dark text-white text-center px-6 py-3 rounded-xl text-md font-medium hover:bg-brand-natural transition-colors"
          >
            Marcar Consulta
          </a>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8 flex flex-col items-center text-center gap-6">
        <Link to="/" className="flex items-center gap-2 mb-4 bg-white/10 p-2 rounded-xl">
          <img src="/src/assets/logo.jpeg" alt="Consultório Anti Burnout" className="h-16 w-auto object-contain invert brightness-0" />
        </Link>
        <div className="flex flex-col gap-2">
          <h3 className="font-heading font-bold text-2xl text-brand-beige">Consultório Anti Burnout</h3>
          <p className="text-brand-natural text-sm uppercase tracking-widest">Psicologia</p>
        </div>
        <p className="text-white/70 italic text-lg font-heading max-w-md">
          "Promovendo saúde mental e bem-estar emocional"
        </p>
        
        <div className="w-16 h-[1px] bg-brand-gold/30 my-4"></div>
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-12 text-sm text-white/60">
          <Link to="/admin" className="hover:text-brand-gold transition-colors">Acesso Restrito</Link>
          <a href="mailto:contato@consultorioantiburnout.com" className="hover:text-brand-gold transition-colors">contato@consultorioantiburnout.com</a>
        </div>
        
        <p className="text-white/40 text-xs mt-8">
          &copy; {new Date().getFullYear()} Consultório Anti Burnout. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-brand-beige">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
