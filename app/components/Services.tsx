'use client';

import { motion } from 'motion/react';

const services = [
  {
    icon: '🔍',
    title: 'Análisis Competitivo',
    description: 'Estudiamos qué funciona en tu sector y lo adaptamos a tu marca',
  },
  {
    icon: '🎬',
    title: 'Scripts Virales',
    description: 'Cada video tiene propósito: enganchar, retener y convertir',
  },
  {
    icon: '📹',
    title: 'Grabación y Dirección',
    description: 'Producción profesional. Solo tienes que aparecer en cámara',
  },
  {
    icon: '✂️',
    title: 'Edición Profesional',
    description: 'Reels y TikToks editados para retener hasta el último segundo',
  },
  {
    icon: '✍️',
    title: 'Descripciones y Hashtags',
    description: 'Copy optimizado para cada plataforma y algoritmo',
  },
  {
    icon: '🎨',
    title: 'Portadas y Miniaturas',
    description: 'Diseño que transmite profesionalismo y genera clics',
  },
];

export function Services() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-slate-950 via-blue-950/50 to-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-slate-400 text-lg">
            Soluciones completas de contenido estratégico para tu negocio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-blue-500/20 hover:border-orange-500/50 overflow-hidden transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              whileHover={{ y: -8 }}
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </div>

              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-5 blur-xl -z-10 transition-opacity duration-300"
                whileHover={{ scale: 1.1 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Platform section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p className="text-slate-400 text-lg mb-6">Donde están tus clientes</p>
          <div className="flex justify-center gap-8 items-center flex-wrap">
            <motion.div
              className="text-6xl"
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              📱 Instagram
            </motion.div>
            <div className="text-2xl text-slate-600">+</div>
            <motion.div
              className="text-6xl"
              whileHover={{ scale: 1.2, rotate: -5 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              🎵 TikTok
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
