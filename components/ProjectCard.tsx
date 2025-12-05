import Link from 'next/link'
import { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link 
      href={`/projects/${project.slug}`}
      className="group block"
    >
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {project.metadata.featured_image && (
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={`${project.metadata.featured_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={project.metadata.title}
              width="400"
              height="300"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
              {project.metadata.title}
            </h3>
            {project.metadata.category && (
              <span className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full">
                {project.metadata.category.value}
              </span>
            )}
          </div>
          
          {project.metadata.project_date && (
            <p className="text-sm text-gray-500">
              {new Date(project.metadata.project_date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long'
              })}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}