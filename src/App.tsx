/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beer, 
  Utensils, 
  CupSoda, 
  Tag, 
  Info, 
  MessageCircle, 
  MapPin, 
  Instagram, 
  Facebook, 
  Menu, 
  X,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { PRODUCTS, Product } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Productos', href: '#productos' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dragon-black/95 backdrop-blur-md py-4 border-b border-dragon-neon/30' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#inicio" className="text-3xl font-display tracking-tighter text-dragon-neon text-glow-red">
          DRAGON<span className="text-white">BAR</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm uppercase tracking-widest font-semibold hover:text-dragon-neon hover:text-glow-red transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-dragon-black border-b border-dragon-neon/20 flex flex-col items-center py-8 space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-xl uppercase font-display tracking-widest hover:text-dragon-neon transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=1920" 
          alt="Bar Background" 
          className="w-full h-full object-cover opacity-50 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dragon-black via-dragon-black/40 to-dragon-black/60" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-dragon-gold text-xl md:text-2xl font-bold uppercase tracking-[0.4em] mb-4 drop-shadow-lg">
            Sabor & Energía
          </h2>
          <h1 className="text-5xl md:text-8xl font-display uppercase leading-none tracking-tighter mb-8 text-white">
            DRAGONBAR - <br />
            <span className="text-dragon-neon text-glow-red">LOS MEJORES TRAGOS</span> <br />
            AL MEJOR PRECIO
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a 
              href="#productos" 
              className="px-12 py-5 bg-dragon-neon text-white font-black uppercase tracking-widest hover:bg-white hover:text-dragon-black transition-all duration-300 rounded-full flex items-center gap-2 glow-red glow-red-hover"
            >
              Ver Productos <ChevronRight size={24} />
            </a>
            <a 
              href="https://wa.me/51933575112?text=Hola,%20quiero%20hacer%20un%20pedido%20en%20DRAGONBAR" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 border-2 border-dragon-gold text-dragon-gold font-black uppercase tracking-widest hover:bg-dragon-gold hover:text-dragon-black transition-all duration-300 rounded-full glow-gold"
            >
              Hacer Pedido
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-dragon-neon"
      >
        <div className="w-6 h-10 border-2 border-dragon-neon rounded-full flex justify-center pt-2 glow-red">
          <div className="w-1.5 h-3 bg-dragon-neon rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const ProductCard = ({ product }: { product: Product; key?: React.Key }) => {
  const [imgSrc, setImgSrc] = useState(product.image);
  const fallbackImage = "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800"; // Elegant bar fallback

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -15 }}
      className="bg-dragon-dark rounded-3xl overflow-hidden border border-white/10 hover:border-dragon-neon/60 transition-all duration-500 group shadow-2xl hover:shadow-dragon-neon/20"
    >
      <div className="relative overflow-hidden">
        <img 
          src={imgSrc} 
          alt="producto" 
          className="transition-transform duration-700 group-hover:scale-110"
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }}
          referrerPolicy="no-referrer"
          onError={() => setImgSrc(fallbackImage)}
        />
        {product.badge && (
          <div className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-tighter shadow-xl ${
            product.badge === 'OFERTA' ? 'bg-dragon-neon text-white glow-red' : 
            product.badge === 'NUEVO' ? 'bg-dragon-gold text-black glow-gold' : 
            'bg-white text-black'
          }`}>
            {product.badge}
          </div>
        )}
        <div className="absolute bottom-4 right-4 bg-dragon-black/80 backdrop-blur-md text-dragon-gold px-4 py-2 rounded-2xl text-lg font-black border border-dragon-gold/30">
          {product.price}
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-display uppercase mb-3 group-hover:text-dragon-neon transition-colors tracking-tight">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-8 line-clamp-2 font-medium">{product.description || "Calidad premium garantizada para tus mejores momentos."}</p>
        <button className="w-full py-4 bg-dragon-neon hover:bg-white hover:text-dragon-black text-white font-black uppercase tracking-widest rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 text-sm glow-red-hover">
          <ShoppingBag size={20} /> Agregar al carrito
        </button>
      </div>
    </motion.div>
  );
};

const Products = () => {
  const [filter, setFilter] = useState<'all' | 'licores' | 'snacks' | 'gaseosas'>('all');

  const filteredProducts = PRODUCTS.filter(p => filter === 'all' ? p.category !== 'promos' : p.category === filter);

  const categories = [
    { id: 'all', name: 'Todos', icon: <Tag size={20} /> },
    { id: 'licores', name: 'Licores', icon: <Beer size={20} /> },
    { id: 'snacks', name: 'Snacks', icon: <Utensils size={20} /> },
    { id: 'gaseosas', name: 'Gaseosas', icon: <CupSoda size={20} /> },
  ];

  return (
    <section id="productos" className="py-32 bg-dragon-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-dragon-gold font-black uppercase tracking-[0.3em] mb-4">Nuestro Menú</h2>
          <h3 className="text-6xl md:text-7xl font-display uppercase text-white">Productos <span className="text-dragon-neon">Top</span></h3>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-5 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-8 py-4 rounded-2xl flex items-center gap-3 font-black uppercase tracking-widest transition-all duration-300 ${
                filter === cat.id 
                  ? 'bg-dragon-neon text-white glow-red scale-105' 
                  : 'bg-dragon-dark text-gray-500 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-12">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Promotions = () => {
  const promos = PRODUCTS.filter(p => p.category === 'promos');

  return (
    <section id="promos" className="py-32 bg-dragon-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-dragon-neon/10 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-dragon-gold/5 blur-[180px] rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-dragon-gold font-black uppercase tracking-[0.3em] mb-4">Especiales</h2>
            <h3 className="text-6xl font-display uppercase text-white">Promociones <span className="text-dragon-neon">Bomba</span></h3>
          </div>
          <p className="text-gray-400 max-w-md text-lg font-medium">
            Diseñadas especialmente para universitarios y grupos de amigos. ¡Ahorra mientras disfrutas al máximo!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {promos.map((promo) => (
            <motion.div 
              key={promo.id}
              whileHover={{ scale: 1.03 }}
              className="flex flex-col lg:flex-row bg-dragon-black rounded-[2.5rem] overflow-hidden border border-dragon-neon/30 group shadow-2xl"
            >
              <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden bg-dragon-black flex items-center justify-center p-6">
                <img 
                  src={promo.image} 
                  alt={promo.name} 
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="lg:w-1/2 p-10 flex flex-col justify-center">
                <div className="inline-block px-4 py-1.5 bg-dragon-neon/20 text-dragon-neon rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-dragon-neon/30">
                  Combo Popular
                </div>
                <h4 className="text-4xl font-display uppercase mb-6 tracking-tight">{promo.name}</h4>
                <p className="text-gray-400 mb-8 text-lg">{promo.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-4xl font-black text-dragon-gold">{promo.price}</span>
                  <button className="px-8 py-4 bg-dragon-neon hover:bg-white hover:text-dragon-black text-white font-black uppercase tracking-widest rounded-2xl transition-all glow-red-hover">
                    Pedir Ahora
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="nosotros" className="py-32 bg-dragon-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden border-8 border-dragon-neon/20 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&q=80&w=800" 
                alt="About Dragonbar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-dragon-neon p-12 rounded-[2rem] hidden md:block glow-red">
              <p className="text-5xl font-display uppercase leading-tight text-white">
                Desde <br /> 2020
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-dragon-gold font-black uppercase tracking-[0.3em] mb-4">Nuestra Historia</h2>
            <h3 className="text-6xl font-display uppercase mb-10">Nosotros</h3>
            <div className="space-y-8 text-gray-300 text-xl leading-relaxed font-medium">
              <p>
                DRAGONBAR nació con la visión de ser el punto de encuentro definitivo para los amantes de la buena noche y los momentos inolvidables. 
              </p>
              <p>
                Nos especializamos en ofrecer una selección premium de licores, snacks y bebidas preparadas que se adaptan al ritmo de vida juvenil y universitario. No solo vendemos productos, vendemos la chispa que inicia tus mejores anécdotas.
              </p>
              <div className="grid grid-cols-2 gap-10 pt-10">
                <div>
                  <h5 className="text-dragon-neon text-5xl font-display uppercase mb-3 text-glow-red">+800</h5>
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-black">Clientes Felices</p>
                </div>
                <div>
                  <h5 className="text-dragon-neon text-5xl font-display uppercase mb-3 text-glow-red">24/7</h5>
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-black">Atención Online</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contacto" className="py-32 bg-dragon-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-dragon-black rounded-[4rem] p-12 md:p-24 border border-dragon-neon/20 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h3 className="text-6xl font-display uppercase mb-10 leading-tight">¿Listo para <br /><span className="text-dragon-neon text-glow-red">el siguiente nivel?</span></h3>
              <p className="text-gray-400 text-xl mb-16 font-medium">
                Contáctanos para pedidos a domicilio, eventos especiales o simplemente para saludarnos. Estamos listos para atenderte con la mejor energía.
              </p>
              
              <div className="space-y-12">
                <div className="flex items-start gap-8">
                  <div className="w-16 h-16 bg-dragon-neon/10 rounded-[1.5rem] flex items-center justify-center text-dragon-neon shrink-0 border border-dragon-neon/20 glow-red">
                    <MessageCircle size={32} />
                  </div>
                  <div>
                    <h5 className="text-2xl font-black uppercase mb-2 tracking-tight">WhatsApp</h5>
                    <p className="text-gray-400 text-lg">+51 933 575 112</p>
                    <a href="https://wa.me/51933575112?text=Hola,%20quiero%20hacer%20un%20pedido%20en%20DRAGONBAR" className="text-dragon-neon font-black uppercase tracking-widest hover:text-white mt-4 inline-block transition-colors">Enviar mensaje</a>
                  </div>
                </div>

                <div className="flex items-start gap-8">
                  <div className="w-16 h-16 bg-dragon-gold/10 rounded-[1.5rem] flex items-center justify-center text-dragon-gold shrink-0 border border-dragon-gold/20 glow-gold">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <h5 className="text-2xl font-black uppercase mb-2 tracking-tight">Ubicación</h5>
                    <p className="text-gray-400 text-lg">Av. Los Incas</p>
                    <p className="text-gray-400 text-lg">Ciudad de Cusco</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dragon-dark/50 p-10 rounded-[3rem] border border-white/5">
              <h4 className="text-3xl font-display uppercase mb-8">Síguenos en redes</h4>
              <div className="flex gap-6 mb-12">
                <a href="#" className="w-16 h-16 bg-white/5 hover:bg-dragon-neon rounded-2xl flex items-center justify-center transition-all duration-300 glow-red-hover">
                  <Instagram size={32} />
                </a>
                <a href="#" className="w-16 h-16 bg-white/5 hover:bg-dragon-neon rounded-2xl flex items-center justify-center transition-all duration-300 glow-red-hover">
                  <Facebook size={32} />
                </a>
              </div>
              
              <div className="aspect-video rounded-[2rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-white/10 shadow-2xl">
                {/* Mock Map */}
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" 
                  alt="Map Location" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 bg-dragon-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-3xl font-display text-dragon-neon text-glow-red">
          DRAGON<span className="text-white">BAR</span>
        </div>
        <p className="text-gray-500 text-sm font-medium text-center md:text-left">
          © 2026 DRAGONBAR. Todos los derechos reservados. <br className="md:hidden" />
          <span className="text-dragon-neon font-bold">Beber en exceso es perjudicial para la salud.</span>
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-gray-500 hover:text-white transition-colors font-bold uppercase text-xs tracking-widest">Términos</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors font-bold uppercase text-xs tracking-widest">Privacidad</a>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/51933575112?text=Hola,%20quiero%20hacer%20un%20pedido%20en%20DRAGONBAR"
      target="_blank"
      rel="noopener noreferrer"
      animate={{ 
        scale: [1, 1.1, 1],
        boxShadow: [
          "0 0 0px rgba(37, 211, 102, 0)",
          "0 0 30px rgba(37, 211, 102, 0.6)",
          "0 0 0px rgba(37, 211, 102, 0)"
        ]
      }}
      transition={{ 
        repeat: Infinity, 
        duration: 2,
        ease: "easeInOut"
      }}
      className="fixed bottom-10 right-10 z-50 w-20 h-20 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#20ba5a] transition-colors"
    >
      <MessageCircle size={40} fill="currentColor" />
    </motion.a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-dragon-neon selection:text-white">
      <Navbar />
      <Hero />
      <Products />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
