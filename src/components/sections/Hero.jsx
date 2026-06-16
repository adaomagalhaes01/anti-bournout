import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-beige via-white to-brand-gold/10 -z-10" />
      
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-brand-natural/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-brand-dark leading-tight mb-6">
              Cuide da sua mente <br className="hidden md:block" />
              <span className="text-brand-gold italic font-normal">antes que ela se apague</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-brand-text/80 mb-10 max-w-2xl font-light leading-relaxed"
          >
            Apoio psicológico online e presencial com atendimento humanizado e especializado na prevenção do Burnout.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a 
              href="#agendar" 
              className="px-8 py-4 bg-brand-dark text-white rounded-full font-medium hover:bg-brand-natural transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Marcar Consulta
            </a>
            <a 
              href="#servicos" 
              className="px-8 py-4 bg-white text-brand-dark border border-brand-dark/20 rounded-full font-medium hover:bg-brand-beige transition-all duration-300"
            >
              Conhecer Serviços
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
