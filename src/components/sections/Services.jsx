import React from 'react';
import { motion } from 'framer-motion';
import { Flame, User, Waves, GraduationCap, Users, Briefcase } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Terapia para Burnout',
      description: 'Prevenção e acompanhamento para esgotamento profissional.',
      icon: <Flame className="w-6 h-6 text-white" />
    },
    {
      title: 'Psicoterapia Individual',
      description: 'Atendimento personalizado para as suas necessidades.',
      icon: <User className="w-6 h-6 text-white" />
    },
    {
      title: 'Ansiedade e Estresse',
      description: 'Gestão emocional e estratégias de enfrentamento.',
      icon: <Waves className="w-6 h-6 text-white" />
    },
    {
      title: 'Psicologia Escolar',
      description: 'Apoio académico e desenvolvimento estudantil.',
      icon: <GraduationCap className="w-6 h-6 text-white" />
    },
    {
      title: 'Apoio Familiar',
      description: 'Orientação emocional para dinâmicas familiares.',
      icon: <Users className="w-6 h-6 text-white" />
    },
    {
      title: 'Saúde Mental no Trabalho',
      description: 'Equilíbrio profissional e bem-estar corporativo.',
      icon: <Briefcase className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-brand-beige/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-dark mb-4">Nossos Serviços</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border border-transparent hover:border-brand-natural/20"
            >
              <div className="w-12 h-12 bg-brand-natural rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-dark transition-colors">
                {service.icon}
              </div>
              <h3 className="font-heading font-bold text-xl text-brand-dark mb-2">{service.title}</h3>
              <p className="text-brand-text/70">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
