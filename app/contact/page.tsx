import { getContact } from '@/lib/cosmic'
import { Contact } from '@/types'

export default async function ContactPage() {
  const contact = await getContact() as Contact | null
  
  if (!contact) {
    return (
      <div className="container mx-auto px-4 py-16">
        <p className="text-center text-gray-600">Contact information not available</p>
      </div>
    )
  }
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">Get in Touch</h1>
        
        {/* Availability Status */}
        <div className="mb-12 text-center">
          <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
            contact.metadata.available 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            <span className={`w-3 h-3 rounded-full ${
              contact.metadata.available ? 'bg-green-500' : 'bg-red-500'
            }`}></span>
            <span className="font-medium">
              {contact.metadata.available 
                ? 'Available for new projects' 
                : 'Currently unavailable'}
            </span>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-secondary rounded-lg p-8 space-y-6">
          {/* Email */}
          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Email</h3>
            <a 
              href={`mailto:${contact.metadata.email}`}
              className="text-lg text-blue-600 hover:text-blue-800 transition-colors"
            >
              {contact.metadata.email}
            </a>
          </div>

          {/* Phone */}
          {contact.metadata.phone && (
            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Phone</h3>
              <a 
                href={`tel:${contact.metadata.phone}`}
                className="text-lg text-blue-600 hover:text-blue-800 transition-colors"
              >
                {contact.metadata.phone}
              </a>
            </div>
          )}

          {/* Location */}
          {contact.metadata.location && (
            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Location</h3>
              <p className="text-lg text-gray-900">{contact.metadata.location}</p>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Feel free to reach out for collaborations, project inquiries, or just to say hello!
          </p>
        </div>
      </div>
    </div>
  )
}