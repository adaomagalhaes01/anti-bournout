import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Escolha o serviço' },
    { num: '02', title: 'Seleccione data' },
    { num: '03', title: 'Confirme consulta' },
    { num: '04', title: 'Receba confirmação' },
  ];

  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-dark mb-4">Como Funciona</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full mb-6"></div>
          <p className="text-brand-text/70 max-w-2xl mx-auto text-lg">
            Um processo simples e transparente para você dar o primeiro passo em direção ao seu bem-estar.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline Line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-brand-beige -translate-y-1/2 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-white border-2 border-brand-natural flex items-center justify-center mb-6 group-hover:bg-brand-natural group-hover:text-white transition-colors duration-300 shadow-sm text-brand-natural">
                  <span className="font-heading font-bold text-2xl">{step.num}</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-brand-dark">{step.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
