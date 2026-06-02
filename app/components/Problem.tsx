'use client';

import { motion } from 'motion/react';

export function Problem() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-slate-900 to-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl">⚡</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">El Problema</h2>
          </div>

          <motion.div
            className="mt-8 space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="text-lg text-slate-300 leading-relaxed">
              Tienes un negocio con <span className="text-orange-400 font-semibold">mucho potencial</span>, pero tu presencia en redes sociales
              <span className="text-orange-400 font-semibold"> no genera visitas ni clientes</span>.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              Publicas ocasionalmente <span className="text-red-400 font-semibold">sin estrategia</span>, y los resultados
              <span className="text-red-400 font-semibold"> simplemente no llegan</span>.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: '📵', text: 'Sin engagement real' },
                { icon: '📉', text: 'Bajo crecimiento' },
                { icon: '🎯', text: 'Sin dirección clara' },
                { icon: '💰', text: 'Clientes no llegaban' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-slate-800 to-slate-700/50 border border-slate-700/50"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-slate-300 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.p
            className="mt-12 text-lg text-center text-transparent bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text font-semibold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            ✦ Pero esto tiene solución ✦
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
