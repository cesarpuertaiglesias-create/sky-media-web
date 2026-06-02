'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-32 bg-gradient-to-br from-slate-950 via-orange-950/20 to-red-950/20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-red-500/5 rounded-full blur-3xl"
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-white">¿Listo para que tu negocio</span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              crezca en redes sociales?
            </span>
          </h2>

          <motion.p
            className="text-lg sm:text-xl text-slate-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            Hablemos sin compromiso. Analicemos tu negocio y diseñemos una estrategia personalizada.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.a
              href="https://wa.me/34644941775?text=Hola%2C%20quiero%20saber%20más%20sobre%20Sky%20Media%20Agency"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-lg flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>📱</span> Contactar por WhatsApp
            </motion.a>
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfQXnBBlQPYg_2AsCoopNcpnkuRjBZ1YJi0CvvOE8fJTEGf6w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border-2 border-blue-400/50 text-blue-300 font-bold rounded-lg hover:bg-blue-500/10 transition-all duration-300 text-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              📝 Llenar Formulario
            </motion.a>
          </motion.div>

          {/* Contact info */}
          <motion.div
            className="mt-16 space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="text-slate-400">También nos encuentras en:</p>
            <div className="flex justify-center gap-6 flex-wrap">
              <motion.a
                href="https://instagram.com/skymediagencyy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-slate-300 hover:text-orange-400 transition-colors"
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                📷 Instagram
              </motion.a>
              <span className="text-slate-600">•</span>
              <motion.a
                href="https://tiktok.com/@skymediagencyy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-slate-300 hover:text-orange-400 transition-colors"
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                🎵 TikTok
              </motion.a>
              <span className="text-slate-600">•</span>
              <motion.a
                href="tel:+34644941775"
                className="text-lg text-slate-300 hover:text-orange-400 transition-colors"
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                📞 +34 644 941 775
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
