export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      properties: {
        Row: {
          id: string
          title: string
          slug: string
          reference_number: string
          description: string | null
          category: string
          listing_type: string
          status: string
          price: number
          price_currency: string
          price_period: string | null
          bedrooms: number | null
          bathrooms: number | null
          land_size: number | null
          building_size: number | null
          built_up_area: string | null
          dimensions: string | null
          carpet_area: string | null
          built_year: number | null
          balcony_count: number | null
          parking_info: string | null
          location_state: string
          location_city: string | null
          location_area: string | null
          full_address: string | null
          latitude: number | null
          longitude: number | null
          video_url: string | null
          featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          reference_number?: string
          description?: string | null
          category: string
          listing_type: string
          status?: string
          price: number
          price_currency?: string
          price_period?: string | null
          bedrooms?: number | null
          bathrooms?: number | null
          land_size?: number | null
          building_size?: number | null
          built_up_area?: string | null
          dimensions?: string | null
          carpet_area?: string | null
          built_year?: number | null
          balcony_count?: number | null
          parking_info?: string | null
          location_state: string
          location_city?: string | null
          location_area?: string | null
          full_address?: string | null
          latitude?: number | null
          longitude?: number | null
          video_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          reference_number?: string
          description?: string | null
          category?: string
          listing_type?: string
          status?: string
          price?: number
          price_currency?: string
          price_period?: string | null
          bedrooms?: number | null
          bathrooms?: number | null
          land_size?: number | null
          building_size?: number | null
          built_up_area?: string | null
          dimensions?: string | null
          carpet_area?: string | null
          built_year?: number | null
          balcony_count?: number | null
          parking_info?: string | null
          location_state?: string
          location_city?: string | null
          location_area?: string | null
          full_address?: string | null
          latitude?: number | null
          longitude?: number | null
          video_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      property_images: {
        Row: {
          id: string
          property_id: string
          image_url: string
          is_cover: boolean
          sort_order: number
        }
        Insert: {
          id?: string
          property_id: string
          image_url: string
          is_cover?: boolean
          sort_order?: number
        }
        Update: {
          id?: string
          property_id?: string
          image_url?: string
          is_cover?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "property_images_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          }
        ]
      }
      amenities: {
        Row: {
          id: string
          name: string
        }
        Insert: {
          id?: string
          name: string
        }
        Update: {
          id?: string
          name?: string
        }
        Relationships: []
      }
      property_amenities: {
        Row: {
          property_id: string
          amenity_id: string
        }
        Insert: {
          property_id: string
          amenity_id: string
        }
        Update: {
          property_id?: string
          amenity_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_amenities_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_amenities_amenity_id_fkey"
            columns: ["amenity_id"]
            isOneToOne: false
            referencedRelation: "amenities"
            referencedColumns: ["id"]
          }
        ]
      }
      inquiries: {
        Row: {
          id: string
          property_id: string | null
          name: string
          phone: string | null
          email: string | null
          message: string | null
          source: string
          status: string
          preferred_date: string | null
          preferred_time: string | null
          attendees: number | null
          complaint_category: string | null
          service_requested: string | null
          project_location: string | null
          project_scope: string | null
          timeline: string | null
          file_url: string | null
          equipment_id: string | null
          operator_required: boolean | null
          origin: string | null
          destination: string | null
          cargo_weight: string | null
          cargo_dimensions: string | null
          logistics_service_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          property_id?: string | null
          name: string
          phone?: string | null
          email?: string | null
          message?: string | null
          source?: string
          status?: string
          preferred_date?: string | null
          preferred_time?: string | null
          attendees?: number | null
          complaint_category?: string | null
          service_requested?: string | null
          project_location?: string | null
          project_scope?: string | null
          timeline?: string | null
          file_url?: string | null
          equipment_id?: string | null
          operator_required?: boolean | null
          origin?: string | null
          destination?: string | null
          cargo_weight?: string | null
          cargo_dimensions?: string | null
          logistics_service_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          property_id?: string | null
          name?: string
          phone?: string | null
          email?: string | null
          message?: string | null
          source?: string
          status?: string
          preferred_date?: string | null
          preferred_time?: string | null
          attendees?: number | null
          complaint_category?: string | null
          service_requested?: string | null
          project_location?: string | null
          project_scope?: string | null
          timeline?: string | null
          file_url?: string | null
          equipment_id?: string | null
          operator_required?: boolean | null
          origin?: string | null
          destination?: string | null
          cargo_weight?: string | null
          cargo_dimensions?: string | null
          logistics_service_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inquiries_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_logistics_service_id_fkey"
            columns: ["logistics_service_id"]
            isOneToOne: false
            referencedRelation: "logistics_services"
            referencedColumns: ["id"]
          }
        ]
      }
      engineering_services: {
        Row: {
          id: string
          title: string
          slug: string
          category: string
          client_problem: string | null
          scope: string | null
          process: string | null
          deliverables: string | null
          suitable_for: string | null
          cover_image_url: string | null
          featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          category: string
          client_problem?: string | null
          scope?: string | null
          process?: string | null
          deliverables?: string | null
          suitable_for?: string | null
          cover_image_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          category?: string
          client_problem?: string | null
          scope?: string | null
          process?: string | null
          deliverables?: string | null
          suitable_for?: string | null
          cover_image_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      engineering_service_images: {
        Row: {
          id: string
          service_id: string
          image_url: string
          caption: string | null
          sort_order: number
        }
        Insert: {
          id?: string
          service_id: string
          image_url: string
          caption?: string | null
          sort_order?: number
        }
        Update: {
          id?: string
          service_id?: string
          image_url?: string
          caption?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "engineering_service_images_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "engineering_services"
            referencedColumns: ["id"]
          }
        ]
      }
      equipment: {
        Row: {
          id: string
          name: string
          slug: string
          reference_number: string
          category: string
          listing_type: string
          status: string
          condition: string | null
          model: string | null
          capacity: string | null
          specifications: string | null
          location_state: string | null
          location_city: string | null
          rental_period_options: string | null
          operator_available: boolean | null
          mobilisation_info: string | null
          warranty_info: string | null
          delivery_info: string | null
          installation_info: string | null
          after_sales_support: string | null
          description: string | null
          cover_image_url: string | null
          featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          reference_number?: string
          category: string
          listing_type: string
          status?: string
          condition?: string | null
          model?: string | null
          capacity?: string | null
          specifications?: string | null
          location_state?: string | null
          location_city?: string | null
          rental_period_options?: string | null
          operator_available?: boolean | null
          mobilisation_info?: string | null
          warranty_info?: string | null
          delivery_info?: string | null
          installation_info?: string | null
          after_sales_support?: string | null
          description?: string | null
          cover_image_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          reference_number?: string
          category?: string
          listing_type?: string
          status?: string
          condition?: string | null
          model?: string | null
          capacity?: string | null
          specifications?: string | null
          location_state?: string | null
          location_city?: string | null
          rental_period_options?: string | null
          operator_available?: boolean | null
          mobilisation_info?: string | null
          warranty_info?: string | null
          delivery_info?: string | null
          installation_info?: string | null
          after_sales_support?: string | null
          description?: string | null
          cover_image_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      equipment_images: {
        Row: {
          id: string
          equipment_id: string
          image_url: string
          is_cover: boolean
          sort_order: number
        }
        Insert: {
          id?: string
          equipment_id: string
          image_url: string
          is_cover?: boolean
          sort_order?: number
        }
        Update: {
          id?: string
          equipment_id?: string
          image_url?: string
          is_cover?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "equipment_images_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          }
        ]
      }
      logistics_services: {
        Row: {
          id: string
          title: string
          slug: string
          category: string
          client_problem: string | null
          scope: string | null
          process: string | null
          deliverables: string | null
          suitable_for: string | null
          cover_image_url: string | null
          featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          category: string
          client_problem?: string | null
          scope?: string | null
          process?: string | null
          deliverables?: string | null
          suitable_for?: string | null
          cover_image_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          category?: string
          client_problem?: string | null
          scope?: string | null
          process?: string | null
          deliverables?: string | null
          suitable_for?: string | null
          cover_image_url?: string | null
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      logistics_service_images: {
        Row: {
          id: string
          service_id: string
          image_url: string
          caption: string | null
          sort_order: number
        }
        Insert: {
          id?: string
          service_id: string
          image_url: string
          caption?: string | null
          sort_order?: number
        }
        Update: {
          id?: string
          service_id?: string
          image_url?: string
          caption?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "logistics_service_images_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "logistics_services"
            referencedColumns: ["id"]
          }
        ]
      }
      company_profile: {
        Row: {
          id: string
          name: string
          logo_url: string | null
          phone: string | null
          whatsapp_number: string | null
          email: string | null
          bio: string | null
          photo_url: string | null
          video_url: string | null
        }
        Insert: {
          id?: string
          name?: string
          logo_url?: string | null
          phone?: string | null
          whatsapp_number?: string | null
          email?: string | null
          bio?: string | null
          photo_url?: string | null
          video_url?: string | null
        }
        Update: {
          id?: string
          name?: string
          logo_url?: string | null
          phone?: string | null
          whatsapp_number?: string | null
          email?: string | null
          bio?: string | null
          photo_url?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          id: string
          title: string
          slug: string
          cover_image_url: string | null
          excerpt: string | null
          content: string | null
          category: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          cover_image_url?: string | null
          excerpt?: string | null
          content?: string | null
          category?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          cover_image_url?: string | null
          excerpt?: string | null
          content?: string | null
          category?: string | null
          created_at?: string
        }
        Relationships: []
      }
      blog_comments: {
        Row: {
          id: string
          post_id: string
          name: string
          email: string | null
          message: string
          created_at: string
        }
        Insert: {
          id?: string
          post_id: string
          name: string
          email?: string | null
          message: string
          created_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          name?: string
          email?: string | null
          message?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const