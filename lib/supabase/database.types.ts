export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      menu_categories: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          name: string
          restaurant_id: string
          slug: string
          station_type: Database["public"]["Enums"]["station_type"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name: string
          restaurant_id: string
          slug: string
          station_type: Database["public"]["Enums"]["station_type"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name?: string
          restaurant_id?: string
          slug?: string
          station_type?: Database["public"]["Enums"]["station_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_categories_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_item_modifiers: {
        Row: {
          menu_item_id: string
          modifier_id: string
        }
        Insert: {
          menu_item_id: string
          modifier_id: string
        }
        Update: {
          menu_item_id?: string
          modifier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_item_modifiers_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_item_modifiers_modifier_id_fkey"
            columns: ["modifier_id"]
            isOneToOne: false
            referencedRelation: "menu_modifiers"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_items: {
        Row: {
          category_id: string
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_available: boolean
          name: string
          price: number
          updated_at: string
          variant_group_id: string | null
          variant_label: string | null
          vat_rate: Database["public"]["Enums"]["vat_rate"]
        }
        Insert: {
          category_id: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_available?: boolean
          name: string
          price: number
          updated_at?: string
          variant_group_id?: string | null
          variant_label?: string | null
          vat_rate?: Database["public"]["Enums"]["vat_rate"]
        }
        Update: {
          category_id?: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_available?: boolean
          name?: string
          price?: number
          updated_at?: string
          variant_group_id?: string | null
          variant_label?: string | null
          vat_rate?: Database["public"]["Enums"]["vat_rate"]
        }
        Relationships: [
          {
            foreignKeyName: "menu_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "menu_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_modifiers: {
        Row: {
          created_at: string
          id: string
          name: string
          price_adjustment: number
          restaurant_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          price_adjustment?: number
          restaurant_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          price_adjustment?: number
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_modifiers_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      order_item_modifiers: {
        Row: {
          id: string
          modifier_id: string | null
          name: string
          order_item_id: string
          price_adjustment: number
        }
        Insert: {
          id?: string
          modifier_id?: string | null
          name: string
          order_item_id: string
          price_adjustment?: number
        }
        Update: {
          id?: string
          modifier_id?: string | null
          name?: string
          order_item_id?: string
          price_adjustment?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_item_modifiers_modifier_id_fkey"
            columns: ["modifier_id"]
            isOneToOne: false
            referencedRelation: "menu_modifiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_item_modifiers_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          menu_item_id: string | null
          notes: string | null
          order_id: string
          quantity: number
          round: number
          station_type: Database["public"]["Enums"]["station_type"]
          status: Database["public"]["Enums"]["order_item_status"]
          unit_price: number
          updated_at: string
          vat_rate: Database["public"]["Enums"]["vat_rate"]
        }
        Insert: {
          created_at?: string
          id?: string
          menu_item_id?: string | null
          notes?: string | null
          order_id: string
          quantity?: number
          round?: number
          station_type: Database["public"]["Enums"]["station_type"]
          status?: Database["public"]["Enums"]["order_item_status"]
          unit_price: number
          updated_at?: string
          vat_rate: Database["public"]["Enums"]["vat_rate"]
        }
        Update: {
          created_at?: string
          id?: string
          menu_item_id?: string | null
          notes?: string | null
          order_id?: string
          quantity?: number
          round?: number
          station_type?: Database["public"]["Enums"]["station_type"]
          status?: Database["public"]["Enums"]["order_item_status"]
          unit_price?: number
          updated_at?: string
          vat_rate?: Database["public"]["Enums"]["vat_rate"]
        }
        Relationships: [
          {
            foreignKeyName: "order_items_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          closed_at: string | null
          created_at: string
          current_round: number
          discount_amount: number
          discount_percent: number
          id: string
          notes: string | null
          opened_at: string
          paid_amount: number
          restaurant_id: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          table_id: string
          total: number
          updated_at: string
          vat_high: number
          vat_low: number
          waiter_id: string | null
        }
        Insert: {
          closed_at?: string | null
          created_at?: string
          current_round?: number
          discount_amount?: number
          discount_percent?: number
          id?: string
          notes?: string | null
          opened_at?: string
          paid_amount?: number
          restaurant_id: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          table_id: string
          total?: number
          updated_at?: string
          vat_high?: number
          vat_low?: number
          waiter_id?: string | null
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          current_round?: number
          discount_amount?: number
          discount_percent?: number
          id?: string
          notes?: string | null
          opened_at?: string
          paid_amount?: number
          restaurant_id?: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          table_id?: string
          total?: number
          updated_at?: string
          vat_high?: number
          vat_low?: number
          waiter_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_table_id_fkey"
            columns: ["table_id"]
            isOneToOne: false
            referencedRelation: "tables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_waiter_id_fkey"
            columns: ["waiter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_items: {
        Row: {
          amount: number
          id: string
          order_item_id: string
          payment_id: string
        }
        Insert: {
          amount: number
          id?: string
          order_item_id: string
          payment_id: string
        }
        Update: {
          amount?: number
          id?: string
          order_item_id?: string
          payment_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_items_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_items_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          method: Database["public"]["Enums"]["payment_method"]
          order_id: string
          vat_high: number
          vat_low: number
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          method: Database["public"]["Enums"]["payment_method"]
          order_id: string
          vat_high?: number
          vat_low?: number
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          method?: Database["public"]["Enums"]["payment_method"]
          order_id?: string
          vat_high?: number
          vat_low?: number
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          pin_code: string | null
          restaurant_id: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          pin_code?: string | null
          restaurant_id?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          pin_code?: string | null
          restaurant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants: {
        Row: {
          address: string | null
          city: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          permission: Database["public"]["Enums"]["app_permission"]
          role: Database["public"]["Enums"]["app_role"]
        }
        Insert: {
          permission: Database["public"]["Enums"]["app_permission"]
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          permission?: Database["public"]["Enums"]["app_permission"]
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      service_modes: {
        Row: {
          created_at: string
          end_time: string
          id: string
          is_active: boolean
          label: string
          mode: Database["public"]["Enums"]["service_mode_type"]
          restaurant_id: string
          start_time: string
        }
        Insert: {
          created_at?: string
          end_time: string
          id?: string
          is_active?: boolean
          label: string
          mode: Database["public"]["Enums"]["service_mode_type"]
          restaurant_id: string
          start_time: string
        }
        Update: {
          created_at?: string
          end_time?: string
          id?: string
          is_active?: boolean
          label?: string
          mode?: Database["public"]["Enums"]["service_mode_type"]
          restaurant_id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_modes_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      station_category_config: {
        Row: {
          category_id: string
          is_visible: boolean
          service_mode_id: string
          station_id: string
        }
        Insert: {
          category_id: string
          is_visible?: boolean
          service_mode_id: string
          station_id: string
        }
        Update: {
          category_id?: string
          is_visible?: boolean
          service_mode_id?: string
          station_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "station_category_config_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "menu_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "station_category_config_service_mode_id_fkey"
            columns: ["service_mode_id"]
            isOneToOne: false
            referencedRelation: "service_modes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "station_category_config_station_id_fkey"
            columns: ["station_id"]
            isOneToOne: false
            referencedRelation: "stations"
            referencedColumns: ["id"]
          },
        ]
      }
      station_category_overrides: {
        Row: {
          category_id: string
          is_visible: boolean
          station_id: string
          updated_at: string
        }
        Insert: {
          category_id: string
          is_visible?: boolean
          station_id: string
          updated_at?: string
        }
        Update: {
          category_id?: string
          is_visible?: boolean
          station_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "station_category_overrides_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "menu_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "station_category_overrides_station_id_fkey"
            columns: ["station_id"]
            isOneToOne: false
            referencedRelation: "stations"
            referencedColumns: ["id"]
          },
        ]
      }
      stations: {
        Row: {
          created_at: string
          display_order: number
          id: string
          name: string
          restaurant_id: string
          station_type: Database["public"]["Enums"]["station_type"]
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          name: string
          restaurant_id: string
          station_type: Database["public"]["Enums"]["station_type"]
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          restaurant_id?: string
          station_type?: Database["public"]["Enums"]["station_type"]
        }
        Relationships: [
          {
            foreignKeyName: "stations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      tables: {
        Row: {
          created_at: string
          current_order_id: string | null
          id: string
          label: string
          position_x: number
          position_y: number
          restaurant_id: string
          seats: number
          status: Database["public"]["Enums"]["table_status"]
          updated_at: string
          zone_id: string
        }
        Insert: {
          created_at?: string
          current_order_id?: string | null
          id?: string
          label: string
          position_x?: number
          position_y?: number
          restaurant_id: string
          seats?: number
          status?: Database["public"]["Enums"]["table_status"]
          updated_at?: string
          zone_id: string
        }
        Update: {
          created_at?: string
          current_order_id?: string | null
          id?: string
          label?: string
          position_x?: number
          position_y?: number
          restaurant_id?: string
          seats?: number
          status?: Database["public"]["Enums"]["table_status"]
          updated_at?: string
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_tables_current_order"
            columns: ["current_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tables_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tables_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      zones: {
        Row: {
          created_at: string
          display_order: number
          id: string
          name: string
          restaurant_id: string
          zone_type: Database["public"]["Enums"]["zone_type"]
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          name: string
          restaurant_id: string
          zone_type: Database["public"]["Enums"]["zone_type"]
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          restaurant_id?: string
          zone_type?: Database["public"]["Enums"]["zone_type"]
        }
        Relationships: [
          {
            foreignKeyName: "zones_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      authorize: {
        Args: {
          requested_permission: Database["public"]["Enums"]["app_permission"]
        }
        Returns: boolean
      }
      custom_access_token_hook: { Args: { event: Json }; Returns: Json }
      resolve_station_type: {
        Args: { p_category_id: string }
        Returns: Database["public"]["Enums"]["station_type"]
      }
      user_restaurant_id: { Args: never; Returns: string }
    }
    Enums: {
      app_permission:
        | "orders.create"
        | "orders.read"
        | "orders.update"
        | "orders.cancel"
        | "orders.discount"
        | "order_items.create"
        | "order_items.update"
        | "order_items.cancel"
        | "payments.create"
        | "payments.read"
        | "tables.read"
        | "tables.update"
        | "menu.read"
        | "menu.manage"
        | "stations.manage"
        | "users.manage"
      app_role: "waiter" | "manager" | "admin"
      order_item_status:
        | "pending"
        | "preparing"
        | "ready"
        | "served"
        | "cancelled"
      order_status: "open" | "closed" | "cancelled"
      payment_method: "cash" | "card" | "pin"
      service_mode_type: "lunch" | "dinner"
      station_type: "starters" | "mains" | "desserts" | "bar"
      table_status: "free" | "occupied" | "ordered" | "billing"
      vat_rate: "low" | "high"
      zone_type: "interior" | "terrace" | "bar"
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
    Enums: {
      app_permission: [
        "orders.create",
        "orders.read",
        "orders.update",
        "orders.cancel",
        "orders.discount",
        "order_items.create",
        "order_items.update",
        "order_items.cancel",
        "payments.create",
        "payments.read",
        "tables.read",
        "tables.update",
        "menu.read",
        "menu.manage",
        "stations.manage",
        "users.manage",
      ],
      app_role: ["waiter", "manager", "admin"],
      order_item_status: [
        "pending",
        "preparing",
        "ready",
        "served",
        "cancelled",
      ],
      order_status: ["open", "closed", "cancelled"],
      payment_method: ["cash", "card", "pin"],
      service_mode_type: ["lunch", "dinner"],
      station_type: ["starters", "mains", "desserts", "bar"],
      table_status: ["free", "occupied", "ordered", "billing"],
      vat_rate: ["low", "high"],
      zone_type: ["interior", "terrace", "bar"],
    },
  },
} as const
