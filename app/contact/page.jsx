'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import SectionWrapper from '@/components/section-wrapper'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'
import Button from '@/components/button'

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [alertType, setAlertType] = useState('success')
  const [alertMessage, setAlertMessage] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const showAlertMessage = (type, message) => {
    setAlertType(type)
    setAlertMessage(message)
    setShowAlert(true)
    setTimeout(() => setShowAlert(false), 5000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )

      setIsLoading(false)
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(true)
      showAlertMessage('success', 'Your message has been sent successfully!')
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      setIsLoading(false)
      console.error(error)
      showAlertMessage('danger', 'Oops! Something went wrong. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center px-4 md:px-8 lg:px-16 pt-32">
        <div className="container-max text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Let's Build Your Next Project
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-[rgb(var(--text-secondary))] max-w-2xl mx-auto"
          >
            I help businesses deploy, launch, and maintain reliable apps & websites with fast AWS + Docker + CI/CD setups. Fill the form below and let's start turning your ideas into reality.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <SectionWrapper>
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <p className="text-[rgb(var(--text-secondary))] mb-8">
                  Reach out through any of the following channels, or fill the form to discuss your project. I respond quickly and professionally.
                </p>
              </div>

              <div className="space-y-6">
                <motion.div whileHover={{ x: 8 }} className="flex gap-4 items-start group">
                  <div className="p-3 rounded-lg bg-blue-100 group-hover:bg-blue-600 transition-colors">
                    <Mail className="text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-[rgb(var(--text-secondary))]">heyfaisalraza@gmail.com</p>
                  </div>
                </motion.div>

                <motion.div whileHover={{ x: 8 }} className="flex gap-4 items-start group">
                  <div className="p-3 rounded-lg bg-blue-100 group-hover:bg-blue-600 transition-colors">
                    <Phone className="text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-[rgb(var(--text-secondary))]">+92 325 2518398</p>
                  </div>
                </motion.div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-lg bg-blue-100">
                    <MapPin className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-[rgb(var(--text-secondary))]">
                      Lahore, Pakistan
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {showAlert && (
                <div className={`p-4 rounded-lg mb-4 ${alertType === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {alertMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[rgb(var(--border-color))] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[rgb(var(--border-color))] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-[rgb(var(--border-color))] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all resize-none"
                    placeholder="Describe your project, challenges, or questions..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </button>

                {submitted && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 mt-4">
                    ✓ Thank you! Your message has been received. I will respond within 24 hours.
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      <Footer />
    </div>
  )
}
