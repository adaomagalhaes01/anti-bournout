import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const BookingSection = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = (data) => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      // Save to localStorage
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const newAppointment = {
        ...data,
        id: Date.now().toString(),
        status: 'Pendente',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('appointments', JSON.stringify([newAppointment, ...appointments]));
      
      toast.success('Consulta agendada com sucesso! Entraremos em contacto em breve.');
      reset();
      setIsSubmitting(false);
    }, 1500);
  };

  // Get today's date for min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="agendar" className="py-24 bg-brand-beige">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-2/5 bg-brand-dark p-10 text-white flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-4">Agende a sua consulta</h2>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                Preencha o formulário e a nossa equipa entrará em contacto para confirmar o horário escolhido. Dê o primeiro passo para o seu bem-estar.
              </p>
            </div>
            <div className="space-y-4 text-sm text-white/70">
              <p>📍 Atendimento Online e Presencial</p>
              <p>🔒 Sigilo e privacidade garantidos</p>
              <p>⭐ Profissionais especializados</p>
            </div>
          </div>

          <div className="md:w-3/5 p-10">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">Nome Completo</label>
                  <input 
                    type="text" 
                    {...register("name", { required: "Nome é obrigatório" })}
                    className={`w-full px-4 py-2 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-brand-gold transition-colors bg-gray-50`}
                    placeholder="João Silva"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">Telefone</label>
                  <input 
                    type="tel" 
                    {...register("phone", { 
                      required: "Telefone é obrigatório",
                      pattern: { value: /^[0-9+\s()-]{9,}$/, message: "Telefone inválido" }
                    })}
                    className={`w-full px-4 py-2 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-brand-gold transition-colors bg-gray-50`}
                    placeholder="+351 900 000 000"
                  />
                  {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-text mb-1">Email</label>
                <input 
                  type="email" 
                  {...register("email", { 
                    required: "Email é obrigatório",
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Email inválido" }
                  })}
                  className={`w-full px-4 py-2 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-brand-gold transition-colors bg-gray-50`}
                  placeholder="joao@email.com"
                />
                {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">Tipo de Atendimento</label>
                  <select 
                    {...register("type", { required: "Selecione o tipo" })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold transition-colors bg-gray-50 appearance-none"
                  >
                    <option value="">Selecione...</option>
                    <option value="Online">Online</option>
                    <option value="Presencial">Presencial</option>
                  </select>
                  {errors.type && <span className="text-red-500 text-xs mt-1 block">{errors.type.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">Serviço</label>
                  <select 
                    {...register("service", { required: "Selecione o serviço" })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold transition-colors bg-gray-50 appearance-none"
                  >
                    <option value="">Selecione...</option>
                    <option value="Terapia para Burnout">Terapia para Burnout</option>
                    <option value="Psicoterapia Individual">Psicoterapia Individual</option>
                    <option value="Ansiedade e Estresse">Ansiedade e Estresse</option>
                    <option value="Psicologia Escolar">Psicologia Escolar</option>
                    <option value="Apoio Familiar">Apoio Familiar</option>
                    <option value="Saúde Mental no Trabalho">Saúde Mental no Trabalho</option>
                  </select>
                  {errors.service && <span className="text-red-500 text-xs mt-1 block">{errors.service.message}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">Data Preferencial</label>
                  <input 
                    type="date" 
                    min={today}
                    {...register("date", { required: "Data é obrigatória" })}
                    className={`w-full px-4 py-2 rounded-lg border ${errors.date ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-brand-gold transition-colors bg-gray-50`}
                  />
                  {errors.date && <span className="text-red-500 text-xs mt-1 block">{errors.date.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">Hora Preferencial</label>
                  <input 
                    type="time" 
                    {...register("time", { required: "Hora é obrigatória" })}
                    className={`w-full px-4 py-2 rounded-lg border ${errors.time ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-brand-gold transition-colors bg-gray-50`}
                  />
                  {errors.time && <span className="text-red-500 text-xs mt-1 block">{errors.time.message}</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-text mb-1">Mensagem (Opcional)</label>
                <textarea 
                  {...register("message")}
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold transition-colors bg-gray-50 resize-none"
                  placeholder="Alguma informação adicional que considere importante..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-brand-gold text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-natural transition-colors flex justify-center items-center mt-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">A enviar...</span>
                ) : (
                  "Confirmar Consulta"
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingSection;
