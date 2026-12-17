export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      ai_insights: {
        Row: {
          content: string
          created_at: string
          id: string
          period: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          period: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          period?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      body_signals: {
        Row: {
          created_at: string
          date: string
          energy: number
          eyes: string
          id: string
          nose: string
          notes: string | null
          teeth: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          energy?: number
          eyes?: string
          id?: string
          nose?: string
          notes?: string | null
          teeth?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          energy?: number
          eyes?: string
          id?: string
          nose?: string
          notes?: string | null
          teeth?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_logs: {
        Row: {
          created_at: string
          date: string
          id: string
          total_points: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          total_points?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          total_points?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      emotion_records: {
        Row: {
          coping_strategy: string | null
          created_at: string
          date: string
          emotion_type: string
          id: string
          intensity: number
          person: string | null
          reflection: string | null
          thoughts: string | null
          trigger: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coping_strategy?: string | null
          created_at?: string
          date?: string
          emotion_type?: string
          id?: string
          intensity?: number
          person?: string | null
          reflection?: string | null
          thoughts?: string | null
          trigger?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          coping_strategy?: string | null
          created_at?: string
          date?: string
          emotion_type?: string
          id?: string
          intensity?: number
          person?: string | null
          reflection?: string | null
          thoughts?: string | null
          trigger?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      goal_collections: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      goals: {
        Row: {
          collection_id: string | null
          created_at: string
          description: string | null
          id: string
          linked_habit_id: string | null
          points: number
          status: string
          target_date: string | null
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          linked_habit_id?: string | null
          points?: number
          status?: string
          target_date?: string | null
          title: string
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          collection_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          linked_habit_id?: string | null
          points?: number
          status?: string
          target_date?: string | null
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "goal_collections"
            referencedColumns: ["id"]
          },
        ]
      }
      log_entries: {
        Row: {
          completed: boolean
          completion_type: string
          created_at: string
          daily_log_id: string
          file_urls: string[] | null
          id: string
          item_id: string
          module_key: string
          notes: string | null
          photo_urls: string[] | null
          sleep_bedtime: string | null
          sleep_waketime: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completion_type?: string
          created_at?: string
          daily_log_id: string
          file_urls?: string[] | null
          id?: string
          item_id: string
          module_key: string
          notes?: string | null
          photo_urls?: string[] | null
          sleep_bedtime?: string | null
          sleep_waketime?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completion_type?: string
          created_at?: string
          daily_log_id?: string
          file_urls?: string[] | null
          id?: string
          item_id?: string
          module_key?: string
          notes?: string | null
          photo_urls?: string[] | null
          sleep_bedtime?: string | null
          sleep_waketime?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "log_entries_daily_log_id_fkey"
            columns: ["daily_log_id"]
            isOneToOne: false
            referencedRelation: "daily_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      module_configs: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      redemptions: {
        Row: {
          id: string
          points_spent: number
          redeemed_at: string
          reward_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          points_spent: number
          redeemed_at?: string
          reward_name: string
          user_id: string
        }
        Update: {
          id?: string
          points_spent?: number
          redeemed_at?: string
          reward_name?: string
          user_id?: string
        }
        Relationships: []
      }
      relationship_records: {
        Row: {
          created_at: string
          date: string
          id: string
          person: string
          problem: string
          reflection: string | null
          solution: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          id?: string
          person?: string
          problem?: string
          reflection?: string | null
          solution?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          person?: string
          problem?: string
          reflection?: string | null
          solution?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rewards: {
        Row: {
          created_at: string
          id: string
          name: string
          points_cost: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          points_cost?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          points_cost?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      screen_time_records: {
        Row: {
          category_breakdown: NonNullable<Json>
          created_at: string
          date: string
          id: string
          notes: string | null
          pickups: number
          screenshot_url: string | null
          total_minutes: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_breakdown?: NonNullable<Json>
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          pickups?: number
          screenshot_url?: string | null
          total_minutes?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          category_breakdown?: NonNullable<Json>
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          pickups?: number
          screenshot_url?: string | null
          total_minutes?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      skip_reasons: {
        Row: {
          created_at: string
          date: string
          id: string
          item_id: string
          module_key: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          id?: string
          item_id: string
          module_key: string
          reason: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          item_id?: string
          module_key?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      todo_collections: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      todos: {
        Row: {
          collection_id: string | null
          completed: boolean
          created_at: string
          due_date: string | null
          id: string
          module_tag: string | null
          points: number
          priority: string
          text: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id?: string | null
          completed?: boolean
          created_at?: string
          due_date?: string | null
          id?: string
          module_tag?: string | null
          points?: number
          priority?: string
          text: string
          updated_at?: string
          user_id: string
        }
        Update: {
          collection_id?: string | null
          completed?: boolean
          created_at?: string
          due_date?: string | null
          id?: string
          module_tag?: string | null
          points?: number
          priority?: string
          text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "todos_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "todo_collections"
            referencedColumns: ["id"]
          },
        ]
      }
      wechat_bindings: {
        Row: {
          created_at: string
          openid: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          openid: string
          user_id: string
        }
        Update: {
          created_at?: string
          openid?: string
          user_id?: string
        }
        Relationships: []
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
