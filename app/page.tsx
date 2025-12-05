import { getProjects } from '@/lib/cosmic'
import { Project } from '@/types'
import ProjectCard from '@/components/ProjectCard'
import Link from 'next/link'

export default async function Home() {
  const projects = await getProjects() as Project[]
  
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
          Creative Design Portfolio
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Crafting meaningful brand experiences through thoughtful design
        </p>
        <div className="flex gap-4 justify-center">
          <Link 
            href="/about"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-gray-800 transition-colors"
          >
            About Me
          </Link>
          <Link 
            href="/contact"
            className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-gray-200 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Projects Grid */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Featured Projects</h2>
        {projects.length === 0 ? (
          <p className="text-gray-600 text-center py-12">No projects available</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}