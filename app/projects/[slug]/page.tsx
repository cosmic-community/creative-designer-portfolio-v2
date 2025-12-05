// app/projects/[slug]/page.tsx
import { getProject, getProjects } from '@/lib/cosmic'
import { Project } from '@/types'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

export async function generateStaticParams() {
  const projects = await getProjects() as Project[]
  
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default async function ProjectPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const project = await getProject(slug) as Project | null
  
  if (!project) {
    return (
      <div className="container mx-auto px-4 py-16">
        <p className="text-center text-gray-600">Project not found</p>
        <div className="text-center mt-8">
          <Link 
            href="/"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link 
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">{project.metadata.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {project.metadata.category && (
              <span className="px-3 py-1 bg-secondary rounded-full">
                {project.metadata.category.value}
              </span>
            )}
            {project.metadata.project_date && (
              <span>
                {new Date(project.metadata.project_date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long'
                })}
              </span>
            )}
          </div>
        </div>

        {/* Featured Image */}
        {project.metadata.featured_image && (
          <div className="mb-12">
            <img
              src={`${project.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
              alt={project.metadata.title}
              width="600"
              height="400"
              className="w-full rounded-lg"
            />
          </div>
        )}

        {/* Description */}
        <div className="prose max-w-none mb-12">
          <ReactMarkdown>{project.metadata.description}</ReactMarkdown>
        </div>

        {/* Gallery */}
        {project.metadata.gallery && project.metadata.gallery.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Project Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.metadata.gallery.map((image, index) => (
                <img
                  key={index}
                  src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                  alt={`${project.metadata.title} gallery image ${index + 1}`}
                  width="400"
                  height="300"
                  className="w-full rounded-lg"
                />
              ))}
            </div>
          </div>
        )}

        {/* External Link */}
        {project.metadata.external_link && (
          <div className="text-center">
            <a
              href={project.metadata.external_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-gray-800 transition-colors"
            >
              View Live Project
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}