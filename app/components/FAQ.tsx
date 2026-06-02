'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

const faqs = [
  {
    question: '¿Necesito experiencia en cámara?',
    answer: 'No, te guiamos en cada paso. Carlos y su equipo se encargan de la dirección profesional. Solo necesitas estar dispuesto a aparecer en el contenido.',
  },
  {
    question: '¿Hacen videos para cualquier sector?',
    answer: 'Nos especializamos en negocios locales. Si tu negocio vende localmente o busca presencia en redes, podemos ayudarte. Desde tiendas hasta servicios profesionales.',
  },
  {
    question: '¿Puedo contratar solo edición?',
    answer: 'Sí, ofrecemos servicios modulares. Puedes contratar solo edición, solo scripts, o un paquete completo. Adaptamos a tu presupuesto.',
  },
  {
    question: '¿Ofrecen mentoría para escalar el negocio?',
    answer: 'Sí, ofrecemos llamadas personalizadas de planificación de contenido. Te enseñamos estrategia para que entiendas qué funciona en tu sector.',
  },
  {
    question: '¿Qué resultados puedo esperar?',
    answer: 'Resultados reales: más followers comprometidos, clientes que te contactan desde redes y un negocio con presencia profesional online.',
  },
  {
    question: '¿Cuánto tiempo tarda en verse resultados?',
    answer: 'Primeros resultados a los 2-3 meses con contenido estratégico consistente. El crecimiento real llega entre 3-6 meses de trabajo.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-slate-400 text-lg">
            Respuestas a tus dudas más comunes
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="rounded-lg border border-blue-500/20 overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <motion.button
                className="w-full p-6 flex items-center justify-between bg-gradient-to-r from-slate-800/50 to-slate-900/30 hover:from-slate-800 hover:to-slate-900/50 transition-all duration-300"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                whileHover={{ paddingRight: 24 }}
              >
                <span className="text-left text-lg font-semibold text-white">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xl text-orange-400 flex-shrink-0"
                >
                  ▼
                </motion.span>
              </motion.button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-6 bg-gradient-to-br from-slate-800/30 to-slate-900/20 border-t border-blue-500/10 text-slate-300 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
