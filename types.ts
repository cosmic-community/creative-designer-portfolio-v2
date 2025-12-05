// Type definitions for Cosmic CMS objects

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    title: string;
    description: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    category?: {
      key: string;
      value: string;
    };
    project_date: string;
    external_link?: string;
  };
}

export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    headline: string;
    bio: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    skills?: string[];
    social_links?: {
      instagram?: string;
      dribbble?: string;
      linkedin?: string;
      behance?: string;
      [key: string]: string | undefined;
    };
  };
}

export interface Contact extends CosmicObject {
  type: 'contact';
  metadata: {
    email: string;
    phone?: string;
    location?: string;
    available: boolean;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

export interface CosmicSingleResponse<T> {
  object: T;
}