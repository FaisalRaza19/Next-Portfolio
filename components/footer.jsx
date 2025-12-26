'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram, Mail } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/FaisalRaza19/', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/heyfaisalraza/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/faisal_raza_2007/', label: 'Instagram' },
    { icon: Mail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=heyfaisalraza@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="bg-gray-50 border-t border-[rgb(var(--border-color))]">
      <div className="section-wrapper">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <h3 className="text-xl font-bold mb-2">Let's Connect</h3>
              <p className="text-[rgb(var(--text-secondary))]">
                Open to opportunities and collaborations
              </p>
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social, i) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-3 rounded-full bg-white border border-[rgb(var(--border-color))] hover:border-blue-500 hover:text-blue-600 transition-colors"
                  >
                    <Icon size={20} />
                  </motion.a>
                )
              })}
            </div>
          </div>

          <div className="border-t border-[rgb(var(--border-color))] pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-[rgb(var(--text-secondary))]">
            <p>&copy; 2025 Faisal Raza Portfolio. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-blue-600 transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-blue-600 transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
