'use client';

import { motion } from 'motion/react';

const steps = [
  {
    number: '1',
    title: 'Llamada Inicial Gratuita',
    description: 'Analizamos tu negocio y definimos objetivos claros',
  },
  {
    number: '2',
    title: 'Estrategia Personalizada',
    description: 'Definimos tipo de contenido y calendario de publicaciones',
  },
  {
    number: '3',
    title: 'Producción Mensual',
    description: 'Grabamos, editamos y publicamos contenido estratégico',
  },
  {
    number: '4',
    title: 'Reportes y Optimización',
    description: 'Analizamos resultados y escalamos lo que funciona',
  },
];

export function Process() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-slate-950 to-slate-900 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Nuestro Proceso
          </h2>
          <p className="text-slate-400 text-lg">
            Cuatro pasos simples para transformar tu negocio
          </p>
        </motion.div>

        <div className="relative">
          {/* Background line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                {/* Step number circle */}
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-orange-500/50 relative z-10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  {step.number}
                </motion.div>

                {/* Card */}
                <motion.div
                  className="text-center p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-blue-500/20 hover:border-orange-500/50 transition-all duration-300"
                  whileHover={{ y: -8 }}
                >
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{step.description}</p>
                </motion.div>

                {/* Connection arrow (hidden on last) */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:block absolute top-8 -right-8 text-2xl text-blue-500/50"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
