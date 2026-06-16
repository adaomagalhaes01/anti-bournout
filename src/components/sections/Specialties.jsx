import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Specialties = () => {
  const items = [
    'Burnout',
    'Gestão emocional',
    'Saúde académica',
    'Desenvolvimento pessoal',
    'Bem-estar emocional'
  ];

  return (
    <section id="especialidades" className="py-16 bg-brand-dark text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
          <div className="md:w-1/3 text-center md:text-left">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Especialidades</h2>
            <p className="text-white/70">Áreas de foco para o seu desenvolvimento.</p>
          </div>
          
          <div className="md:w-2/3 flex flex-wrap justify-center md:justify-end gap-3 md:gap-4">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-full border border-white/10 hover:bg-white/20 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                <span className="font-medium text-sm md:text-base">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specialties;
