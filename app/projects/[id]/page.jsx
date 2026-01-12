'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Github, ExternalLink, Code } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Button from '@/components/button'
import { allProjects } from '@/temp/projectData'

export default function ProjectDetail({ params }) {
  const project = allProjects[params.id - 1]

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-blue-600 hover:text-blue-700">
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Image */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mt-20 w-full flex justify-center items-center"
      >
        <img
          src={project.image || '/placeholder.svg'}
          alt={project.title}
          className="w-full border-t-2 max-w-[1200px] h-auto object-contain rounded-xl shadow-lg"
        />
      </motion.section>

      {/* Project Content */}
      <div className="section-wrapper">
        <div className="container-max">
          {/* Back Button */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
            <Link href="/projects" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
              <ArrowLeft size={20} />
              Back to Projects
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="lg:col-span-2">
              <h1 className="text-5xl font-bold mb-6">{project.title}</h1>

              {/* Business-Focused Description */}
              <div className="prose prose-lg max-w-none mb-12">
                <p className="text-xl text-[rgb(var(--text-secondary))] leading-relaxed">
                  {project.LongDescription}
                </p>
              </div>

              {/* Key Benefits / Features */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold mb-6">Key Benefits & Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.keyFeatures.map((feature, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 rounded-full bg-blue-600" />
                      </div>
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technologies Used */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Technologies Used</h2>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <motion.span key={tag} whileHover={{ scale: 1.05 }} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium">
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">

                {/* Project Links */}
                <div className="space-y-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Button size="lg" variant="outline" className="w-full justify-center gap-2">
                        <Github size={20} />
                        View Code
                      </Button>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <Button size="lg" className="w-full justify-center gap-2">
                        <ExternalLink size={20} />
                        Live Demo
                      </Button>
                    </a>
                  )}
                </div>

                {/* Project Info / Trust Box */}
                <div className="p-6 bg-gray-50 rounded-lg border border-[rgb(var(--border-color))]">
                  <div className="flex items-center gap-2 mb-4">
                    <Code size={20} className="text-blue-600" />
                    <h3 className="font-bold">Project Info</h3>
                  </div>
                  <div className="space-y-3 text-sm text-[rgb(var(--text-secondary))]">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Status</p>
                      <p>Completed & Live</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Year</p>
                      <p>2025</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Client</p>
                      <p>Private Client</p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Next Project CTA */}
      <section className="section-wrapper bg-gray-50 border-t border-[rgb(var(--border-color))]">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-6">Want a project like this for your business?</h2>
          <p className="text-lg text-[rgb(var(--text-secondary))] mb-4">
            I help businesses deploy scalable, reliable, and fully-managed web applications that drive results.
          </p>
          <Link href="/contact">
            <Button size="lg">
              Let's Talk <ArrowLeft size={20} className="rotate-180" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
