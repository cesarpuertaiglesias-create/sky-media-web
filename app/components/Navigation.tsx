'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export function Navbar() {
  return (
    <motion.nav
      className="fixed top-0 z-50 w-full"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="backdrop-blur-md bg-slate-950/80 border-b border-blue-500/10 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            ✦ Sky Media
          </motion.div>

          {/* CTA Button */}
          <motion.a
            href="https://wa.me/34644941775?text=Hola%2C%20estoy%20interesado%20en%20Sky%20Media%20Agency"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full text-sm hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            WhatsApp
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}

export function FloatingButton() {
  return (
    <motion.a
      href="https://wa.me/34644941775?text=Hola%2C%20estoy%20interesado%20en%20Sky%20Media%20Agency"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 sm:bottom-8 sm:right-8 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-2xl sm:text-3xl shadow-lg hover:shadow-2xl transition-shadow"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ scale: 1.1, rotate: 10 }}
      whileTap={{ scale: 0.95 }}
    >
      💬
    </motion.a>
  );
}

export function Footer() {
  return (
    <motion.footer
      className="bg-gradient-to-t from-slate-950 to-slate-900 border-t border-blue-500/10 px-4 sm:px-6 lg:px-8 py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
              ✦ Sky Media Agency
            </h3>
            <p className="text-slate-400">
              Transformamos negocios locales en marcas que venden en redes sociales.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces</h4>
            <div className="space-y-2 text-slate-400">
              <motion.a
                href="#"
                className="block hover:text-orange-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                Inicio
              </motion.a>
              <motion.a
                href="#"
                className="block hover:text-orange-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                Servicios
              </motion.a>
              <motion.a
                href="#contact"
                className="block hover:text-orange-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                Contacto
              </motion.a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <div className="space-y-2 text-slate-400">
              <motion.a
                href="tel:+34644941775"
                className="block hover:text-orange-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                📞 +34 644 941 775
              </motion.a>
              <motion.a
                href="https://instagram.com/skymediagencyy"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-orange-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                📷 @skymediagencyy
              </motion.a>
              <motion.a
                href="https://wa.me/34644941775"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-orange-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                💬 WhatsApp
              </motion.a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-500/10 pt-8">
          <p className="text-center text-slate-500 text-sm">
            © 2026 Sky Media Agency. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
