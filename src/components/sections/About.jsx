import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const cards = [
    {
      title: 'MISSÃO',
      description: 'Promover saúde mental através de serviços psicológicos inovadores e acessíveis.',
      icon: <Target className="w-8 h-8 text-brand-gold mb-4" />
    },
    {
      title: 'VISÃO',
      description: 'Ser referência em psicologia online e psicologia escolar, transformando vidas.',
      icon: <Eye className="w-8 h-8 text-brand-gold mb-4" />
    },
    {
      title: 'VALORES',
      description: 'Ética, Humanização, Empatia, Inclusão, Sigilo e Bem-estar em primeiro lugar.',
      icon: <Heart className="w-8 h-8 text-brand-gold mb-4" />
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-dark mb-6">Quem Somos</h2>
          <p className="text-brand-text/80 text-lg leading-relaxed">
            Consultório dedicado à promoção da saúde mental e equilíbrio emocional através de atendimento psicológico acessível, moderno e acolhedor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-beige rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              {card.icon}
              <h3 className="font-heading font-bold text-xl text-brand-dark mb-3 tracking-wide">{card.title}</h3>
              <p className="text-brand-text/70">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
