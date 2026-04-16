export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profile: {
        Row: {
          id: string;
          full_name: string;
          title: string | null;
          tagline: string | null;
          bio: string | null;
          avatar_url: string | null;
          resume_url: string | null;
          email: string | null;
          location: string | null;
          github_url: string | null;
          linkedin_url: string | null;
          twitter_url: string | null;
          website_url: string | null;
          years_of_experience: number | null;
          available_for_hire: boolean;
          meta_title: string | null;
          meta_description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          title?: string | null;
          tagline?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          resume_url?: string | null;
          email?: string | null;
          location?: string | null;
          github_url?: string | null;
          linkedin_url?: string | null;
          twitter_url?: string | null;
          website_url?: string | null;
          years_of_experience?: number | null;
          available_for_hire?: boolean;
          meta_title?: string | null;
          meta_description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          title?: string | null;
          tagline?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          resume_url?: string | null;
          email?: string | null;
          location?: string | null;
          github_url?: string | null;
          linkedin_url?: string | null;
          twitter_url?: string | null;
          website_url?: string | null;
          years_of_experience?: number | null;
          available_for_hire?: boolean;
          meta_title?: string | null;
          meta_description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      skills: {
        Row: {
          id: string;
          name: string;
          category: string;
          icon_name: string | null;
          proficiency: number | null;
          display_order: number;
          is_featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          category: string;
          icon_name?: string | null;
          proficiency?: number | null;
          display_order?: number;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          category?: string;
          icon_name?: string | null;
          proficiency?: number | null;
          display_order?: number;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      experience: {
        Row: {
          id: string;
          company_name: string;
          company_url: string | null;
          company_logo_url: string | null;
          role: string;
          location: string | null;
          start_date: string;
          end_date: string | null;
          description: string | null;
          technologies: string[] | null;
          display_order: number;
          is_visible: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_name: string;
          company_url?: string | null;
          company_logo_url?: string | null;
          role: string;
          location?: string | null;
          start_date: string;
          end_date?: string | null;
          description?: string | null;
          technologies?: string[] | null;
          display_order?: number;
          is_visible?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          company_url?: string | null;
          company_logo_url?: string | null;
          role?: string;
          location?: string | null;
          start_date?: string;
          end_date?: string | null;
          description?: string | null;
          technologies?: string[] | null;
          display_order?: number;
          is_visible?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          long_description: string | null;
          thumbnail_url: string | null;
          live_url: string | null;
          github_url: string | null;
          technologies: string[] | null;
          category: string | null;
          metrics: string | null;
          is_featured: boolean;
          is_visible: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          long_description?: string | null;
          thumbnail_url?: string | null;
          live_url?: string | null;
          github_url?: string | null;
          technologies?: string[] | null;
          category?: string | null;
          metrics?: string | null;
          is_featured?: boolean;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string | null;
          long_description?: string | null;
          thumbnail_url?: string | null;
          live_url?: string | null;
          github_url?: string | null;
          technologies?: string[] | null;
          category?: string | null;
          metrics?: string | null;
          is_featured?: boolean;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          excerpt: string | null;
          content: string;
          cover_image_url: string | null;
          tags: string[] | null;
          is_published: boolean;
          published_at: string | null;
          reading_time_minutes: number | null;
          view_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          excerpt?: string | null;
          content: string;
          cover_image_url?: string | null;
          tags?: string[] | null;
          is_published?: boolean;
          published_at?: string | null;
          reading_time_minutes?: number | null;
          view_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          excerpt?: string | null;
          content?: string;
          cover_image_url?: string | null;
          tags?: string[] | null;
          is_published?: boolean;
          published_at?: string | null;
          reading_time_minutes?: number | null;
          view_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          author_name: string;
          author_role: string | null;
          author_company: string | null;
          author_avatar_url: string | null;
          author_linkedin_url: string | null;
          content: string;
          rating: number | null;
          is_featured: boolean;
          is_visible: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_name: string;
          author_role?: string | null;
          author_company?: string | null;
          author_avatar_url?: string | null;
          author_linkedin_url?: string | null;
          content: string;
          rating?: number | null;
          is_featured?: boolean;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          author_name?: string;
          author_role?: string | null;
          author_company?: string | null;
          author_avatar_url?: string | null;
          author_linkedin_url?: string | null;
          content?: string;
          rating?: number | null;
          is_featured?: boolean;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      open_source_contributions: {
        Row: {
          id: string;
          project_name: string;
          project_url: string | null;
          description: string | null;
          contribution_type: string | null;
          stars: number | null;
          language: string | null;
          is_visible: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_name: string;
          project_url?: string | null;
          description?: string | null;
          contribution_type?: string | null;
          stars?: number | null;
          language?: string | null;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_name?: string;
          project_url?: string | null;
          description?: string | null;
          contribution_type?: string | null;
          stars?: number | null;
          language?: string | null;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      achievements: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          icon_name: string | null;
          date: string | null;
          url: string | null;
          category: string | null;
          is_visible: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          icon_name?: string | null;
          date?: string | null;
          url?: string | null;
          category?: string | null;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          icon_name?: string | null;
          date?: string | null;
          url?: string | null;
          category?: string | null;
          is_visible?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string | null;
          message: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject?: string | null;
          message: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          subject?: string | null;
          message?: string;
          is_read?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      increment_view_count: {
        Args: {
          post_id: string;
        };
        Returns: undefined;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Convenience type exports
export type Profile = Database["public"]["Tables"]["profile"]["Row"];
export type Skill = Database["public"]["Tables"]["skills"]["Row"];
export type Experience = Database["public"]["Tables"]["experience"]["Row"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];
export type Testimonial = Database["public"]["Tables"]["testimonials"]["Row"];
export type OpenSourceContribution =
  Database["public"]["Tables"]["open_source_contributions"]["Row"];
export type Achievement = Database["public"]["Tables"]["achievements"]["Row"];
export type ContactMessage =
  Database["public"]["Tables"]["contact_messages"]["Row"];
