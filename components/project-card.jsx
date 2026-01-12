'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Github, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function ProjectCard({
  id,
  title,
  shortDescription,
  image,
  tags,
  github,
  demo,
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden border border-[rgb(var(--border-color))] hover:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-xl group"
    >
      {/* Project Image */}
      <div className="relative overflow-hidden bg-gray-100 h-64">
        <img
          src={image || '/placeholder.svg'}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="flex gap-3">
            {github && (
              <motion.a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-white rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
                title="View Source Code"
              >
                <Github size={20} />
              </motion.a>
            )}
            {demo && (
              <motion.a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-white rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
                title="View Live Demo"
              >
                <ExternalLink size={20} />
              </motion.a>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <Link href={`/projects/${id}`}>
          <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors cursor-pointer">
            {title}
          </h3>
        </Link>

        {/* Business-focused Description */}
        <p className="text-[rgb(var(--text-secondary))] text-sm mb-4 line-clamp-3">
          {shortDescription}
        </p>

        {/* Key Tags Highlight */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* View Project Button */}
        <Link href={`/projects/${id}`}>
          <motion.button
            whileHover={{ gap: 8 }}
            className="w-full flex items-center justify-center gap-2 py-3 text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            Learn How This Helps Businesses <ArrowRight size={16} />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  )
}
