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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_permissoes: {
        Row: {
          created_at: string
          email: string | null
          id: string
          modulo: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          modulo: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          modulo?: string
          user_id?: string
        }
        Relationships: []
      }
      avaliacoes: {
        Row: {
          comentario: string | null
          created_at: string
          id: string
          positivo: boolean
          solucao_id: string | null
        }
        Insert: {
          comentario?: string | null
          created_at?: string
          id?: string
          positivo: boolean
          solucao_id?: string | null
        }
        Update: {
          comentario?: string | null
          created_at?: string
          id?: string
          positivo?: boolean
          solucao_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avaliacoes_solucao_id_fkey"
            columns: ["solucao_id"]
            isOneToOne: false
            referencedRelation: "solucoes"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcasts: {
        Row: {
          ativo: boolean
          created_at: string
          fim: string | null
          id: string
          inicio: string
          mensagem: string
          tipo: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          fim?: string | null
          id?: string
          inicio?: string
          mensagem: string
          tipo?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          fim?: string | null
          id?: string
          inicio?: string
          mensagem?: string
          tipo?: string
        }
        Relationships: []
      }
      buscas: {
        Row: {
          created_at: string
          id: string
          solucao_id: string | null
          termo: string
        }
        Insert: {
          created_at?: string
          id?: string
          solucao_id?: string | null
          termo: string
        }
        Update: {
          created_at?: string
          id?: string
          solucao_id?: string | null
          termo?: string
        }
        Relationships: [
          {
            foreignKeyName: "buscas_solucao_id_fkey"
            columns: ["solucao_id"]
            isOneToOne: false
            referencedRelation: "solucoes"
            referencedColumns: ["id"]
          },
        ]
      }
      coletas: {
        Row: {
          autor: string | null
          autor_token: string
          created_at: string
          id: string
          lida_admin: boolean
          problema: string
          ramal: string | null
          resposta: string | null
          solucao_sugerida: string | null
          status: string
          updated_at: string
          vista_autor: boolean
        }
        Insert: {
          autor?: string | null
          autor_token?: string
          created_at?: string
          id?: string
          lida_admin?: boolean
          problema: string
          ramal?: string | null
          resposta?: string | null
          solucao_sugerida?: string | null
          status?: string
          updated_at?: string
          vista_autor?: boolean
        }
        Update: {
          autor?: string | null
          autor_token?: string
          created_at?: string
          id?: string
          lida_admin?: boolean
          problema?: string
          ramal?: string | null
          resposta?: string | null
          solucao_sugerida?: string | null
          status?: string
          updated_at?: string
          vista_autor?: boolean
        }
        Relationships: []
      }
      configuracoes: {
        Row: {
          assinatura: string | null
          banner_texto: string | null
          banner_titulo: string | null
          banner_url: string | null
          id: string
          logo_url: string | null
          respostas_padrao: Json
          updated_at: string
        }
        Insert: {
          assinatura?: string | null
          banner_texto?: string | null
          banner_titulo?: string | null
          banner_url?: string | null
          id?: string
          logo_url?: string | null
          respostas_padrao?: Json
          updated_at?: string
        }
        Update: {
          assinatura?: string | null
          banner_texto?: string | null
          banner_titulo?: string | null
          banner_url?: string | null
          id?: string
          logo_url?: string | null
          respostas_padrao?: Json
          updated_at?: string
        }
        Relationships: []
      }
      documentos: {
        Row: {
          arquivo_url: string
          created_at: string
          descricao: string | null
          id: string
          nome: string
          ordem: number
        }
        Insert: {
          arquivo_url: string
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          ordem?: number
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          ordem?: number
        }
        Relationships: []
      }
      gestores: {
        Row: {
          atribuicoes: string | null
          created_at: string
          email: string | null
          id: string
          nome: string
          ramal: string | null
          setor_id: string | null
        }
        Insert: {
          atribuicoes?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome: string
          ramal?: string | null
          setor_id?: string | null
        }
        Update: {
          atribuicoes?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome?: string
          ramal?: string | null
          setor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gestores_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      setores: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          nome: string
        }
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
        }
        Relationships: []
      }
      solucoes: {
        Row: {
          acessos: number
          conteudo: string
          created_at: string
          id: string
          imagens: Json
          palavras_chave: string[]
          publicada: boolean
          referencias: string[]
          resumo: string | null
          setor_id: string | null
          titulo: string
          updated_at: string
        }
        Insert: {
          acessos?: number
          conteudo?: string
          created_at?: string
          id?: string
          imagens?: Json
          palavras_chave?: string[]
          publicada?: boolean
          referencias?: string[]
          resumo?: string | null
          setor_id?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          acessos?: number
          conteudo?: string
          created_at?: string
          id?: string
          imagens?: Json
          palavras_chave?: string[]
          publicada?: boolean
          referencias?: string[]
          resumo?: string | null
          setor_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "solucoes_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      sugestoes: {
        Row: {
          autor: string | null
          autor_token: string
          created_at: string
          id: string
          lida_admin: boolean
          ramal: string | null
          resposta: string | null
          status: string
          texto: string
          updated_at: string
          vista_autor: boolean
        }
        Insert: {
          autor?: string | null
          autor_token?: string
          created_at?: string
          id?: string
          lida_admin?: boolean
          ramal?: string | null
          resposta?: string | null
          status?: string
          texto: string
          updated_at?: string
          vista_autor?: boolean
        }
        Update: {
          autor?: string | null
          autor_token?: string
          created_at?: string
          id?: string
          lida_admin?: boolean
          ramal?: string | null
          resposta?: string | null
          status?: string
          texto?: string
          updated_at?: string
          vista_autor?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      marcar_vistas: { Args: { _tokens: string[] }; Returns: undefined }
      minhas_coletas: {
        Args: { _tokens: string[] }
        Returns: {
          created_at: string
          id: string
          problema: string
          ramal: string
          resposta: string
          solucao_sugerida: string
          status: string
          updated_at: string
          vista_autor: boolean
        }[]
      }
      minhas_sugestoes: {
        Args: { _tokens: string[] }
        Returns: {
          created_at: string
          id: string
          ramal: string
          resposta: string
          status: string
          texto: string
          updated_at: string
          vista_autor: boolean
        }[]
      }
      registrar_acesso: { Args: { _solucao_id: string }; Returns: undefined }
      registrar_busca: { Args: { _termo: string }; Returns: undefined }
      tem_permissao: {
        Args: { _modulo: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
