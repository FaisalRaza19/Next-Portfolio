'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Code, Sparkles } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Button from '@/components/button'
import SectionWrapper from '@/components/section-wrapper'
import ProjectCard from '@/components/project-card'
import Link from 'next/link'
import {allProjects} from "../temp/projectData.js"



export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 pt-20">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-headings font-bold mb-6 text-balance-heading">
              Crafting Digital{' '}
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                Excellence
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-[rgb(var(--text-secondary))] mb-8 max-w-2xl mx-auto"
          >
            Full-stack developer creating modern, scalable web applications with clean code and
            exceptional user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" href="/projects">
              View My Work <ArrowRight size={20} />
            </Button>
            <Button size="lg" variant="outline" href="/contact">
              Get in Touch
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-blue-600 rounded-full flex items-start justify-center p-2">
            <motion.div className="w-1 h-2 bg-blue-600 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <SectionWrapper className="bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-2">
              <Sparkles size={32} className="text-blue-600" />
              Featured Projects
            </h2>
            <p className="text-[rgb(var(--text-secondary))] text-lg max-w-2xl">
              A selection of projects showcasing modern development practices and design excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/projects">
              <Button size="lg" variant="outline">
                View All Projects <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Skills Preview */}
      <SectionWrapper>
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-2">
              <Code size={32} className="text-blue-600" />
              Technical Expertise
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: 'Frontend', skills: ['React', 'Next.js', 'Java Script', 'Tailwind CSS'] },
              { category: 'Backend', skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB'] },
              { category: 'Tools', skills: ['Git', 'Docker', 'Vercel', 'AWS'] },
              { category: 'Design', skills: ['Figma', 'UI/UX', 'Responsive Design', 'Animation'] },
            ].map((skillGroup, i) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl border border-[rgb(var(--border-color))] hover:border-blue-500 transition-all bg-white"
              >
                <h3 className="font-bold text-lg mb-4 text-blue-600">{skillGroup.category}</h3>
                <div className="space-y-2">
                  {skillGroup.skills.map((skill) => (
                    <p key={skill} className="text-[rgb(var(--text-secondary))]">
                      • {skill}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Work Together?</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss your next project and create something amazing together.
            </p>
            <Link href="/contact">
              <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
                Start a Conversation <ArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>

      <Footer />
    </div>
  )
}
