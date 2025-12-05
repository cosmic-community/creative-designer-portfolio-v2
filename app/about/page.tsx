import { getAbout } from '@/lib/cosmic'
import { About } from '@/types'
import ReactMarkdown from 'react-markdown'

export default async function AboutPage() {
  const about = await getAbout() as About | null
  
  if (!about) {
    return (
      <div className="container mx-auto px-4 py-16">
        <p className="text-center text-gray-600">About information not available</p>
      </div>
    )
  }
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Profile Section */}
        <div className="mb-12 text-center">
          {about.metadata.profile_photo && (
            <img
              src={`${about.metadata.profile_photo.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
              alt={about.title}
              width="200"
              height="200"
              className="w-48 h-48 rounded-full mx-auto mb-6 object-cover"
            />
          )}
          <h1 className="text-4xl font-bold mb-4 text-gray-900">{about.title}</h1>
          <p className="text-xl text-gray-600">{about.metadata.headline}</p>
        </div>

        {/* Bio Section */}
        <div className="prose max-w-none mb-12">
          <ReactMarkdown>{about.metadata.bio}</ReactMarkdown>
        </div>

        {/* Skills Section */}
        {about.metadata.skills && about.metadata.skills.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Skills & Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {about.metadata.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Social Links */}
        {about.metadata.social_links && Object.keys(about.metadata.social_links).length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Connect With Me</h2>
            <div className="flex gap-4">
              {Object.entries(about.metadata.social_links).map(([platform, url]) => {
                if (!url) return null
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-gray-800 transition-colors capitalize"
                  >
                    {platform}
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}