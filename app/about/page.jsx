'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import SectionWrapper from '@/components/section-wrapper'
import { Award, Zap, Heart } from 'lucide-react'

const experiences = [
  {
    year: 'Late 2025 - Present',
    title: 'Cloud-Native Full Stack Engineer',
    company: 'Enterprise E-Commerce Project',
    description: 'Architecting a scalable microservices-based e-commerce platform using a Turborepo monorepo. I developed distinct services (Auth, Order, Payment) using Node.js (Fastify & Hono) and orchestrated event-driven communication via Apache Kafka. Deploying containerized services to AWS using Kubernetes (K3s) and Amazon ECR, ensuring high availability and robust CI/CD pipelines.'
  },
  {
    year: '2024 - 2025',
    title: 'MERN Stack Developer',
    company: 'Personal & Startup Projects',
    description: 'Built complex full-stack applications including a comprehensive Job Portal and a DLD management system. Utilized the MERN stack to handle RESTful APIs, complex database schemas with MongoDB, and secure authentication. Focused on state management and creating responsive, data-driven user interfaces.',
  },
  {
    year: '2023 - 2024',
    title: 'Frontend Developer',
    company: 'UI/UX & Web Apps',
    description: 'Developed high-fidelity frontend replicas (Netflix Clone) and utility applications (Weather App, News Monkey). Mastered React.js fundamentals, Tailwind CSS for styling, and responsive design principles to create engaging user experiences.',
  },
];


const skills = [
  {
    category: 'Frontend & Architecture',
    items: ['Next.js', 'React', 'Turborepo', 'Tailwind CSS', 'Java Script', 'Clerk Auth', 'Stripe'],
  },
  {
    category: 'Backend & Microservices',
    items: ['Node.js', 'Fastify', 'Hono', 'Apache Kafka', 'PostgreSQL', 'MongoDB', 'Prisma'],
  },
  {
    category: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes (K3s/K8s)', 'AWS (EC2/ECR/EKS)', 'GitHub Actions', 'Linux', 'Git','Jenkins'],
  },
]

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="min-h-[60vh] flex items-center justify-center px-4 md:px-8 lg:px-16 pt-32">
        <div className="container-max text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            About Me
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-[rgb(var(--text-secondary))] max-w-3xl mx-auto"
          >
            Hi, I’m Faisal Raza, a Software Engineer specializing in scalable Microservices and Cloud-Native architectures.
            I move beyond simple web apps to build complex, event-driven systems using technologies like Kafka, Kubernetes,
            and Fastify. My passion lies in solving architectural challenges—from orchestrating Docker containers on AWS
            to optimizing database queries in high-performance SaaS environments.
          </motion.p>
        </div>
      </section>

      {/* About Content */}
      <SectionWrapper>
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="/me.jpg"
                alt="Professional portrait"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-4">Who I Am</h2>
                <p className="text-[rgb(var(--text-secondary))] leading-relaxed mb-4">
                  I am a full-stack engineer driven by technical complexity. While I have a strong background in frontend design,
                  my core expertise is in backend engineering and DevOps.
                </p>
                <p className="text-[rgb(var(--text-secondary))] leading-relaxed mb-4">
                  Currently, I am focused on building distributed systems using <strong>Microservices</strong>.
                  I have hands-on experience deploying production-grade applications to <strong>AWS</strong> using 
                  <strong> Kubernetes</strong> and managing asynchronous data flows with <strong>Kafka</strong>.
                </p>
                <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                  Whether it's debugging a Docker container or setting up a multi-tenant monorepo, I enjoy the
                  entire lifecycle of software development.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Experience */}
      <SectionWrapper className="bg-gray-50">
        <div className="container-max">
          <h2 className="text-4xl font-bold mb-12">Experience</h2>

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-lg border border-[rgb(var(--border-color))] bg-white hover:border-blue-500 transition-all shadow-sm"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Award className="text-blue-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-blue-600 font-semibold">{exp.year}</p>
                    <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-[rgb(var(--text-secondary))] mb-2 font-medium">{exp.company}</p>
                    <p className="text-[rgb(var(--text-secondary))]">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Skills */}
      <SectionWrapper>
        <div className="container-max">
          <h2 className="text-4xl font-bold mb-12">Skills & Technologies</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skillGroup, i) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="text-blue-600" size={24} />
                  <h3 className="text-xl font-bold">{skillGroup.category}</h3>
                </div>
                <div className="space-y-3">
                  {skillGroup.items.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ x: 8 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
                    >
                      <span className="font-medium">{skill}</span>
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <Footer />
    </div>
  )
}