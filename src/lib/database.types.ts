/**
 * GERADO AUTOMATICAMENTE — não edite à mão.
 *
 * Reflete o schema real do banco. Depois de aplicar uma migration, rode:
 *
 *   SUPABASE_ACCESS_TOKEN=sbp_... node scripts/gerar-tipos.mjs eptroarvhwhstizyjjfh
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string;
          session_id: string;
          student_id: string;
          status: Database["public"]["Enums"]["booking_status"];
          waitlist_pos: number | null;
          booked_at: string;
          canceled_at: string | null;
          cancel_reason: string | null;
          checked_in_at: string | null;
          checked_in_by: string | null;
          created_at: string;
          updated_at: string;
          reposicao_de: string | null;
        };
        Insert: {
          id?: string;
          session_id: string;
          student_id: string;
          status?: Database["public"]["Enums"]["booking_status"];
          waitlist_pos?: number | null;
          booked_at?: string;
          canceled_at?: string | null;
          cancel_reason?: string | null;
          checked_in_at?: string | null;
          checked_in_by?: string | null;
          created_at?: string;
          updated_at?: string;
          reposicao_de?: string | null;
        };
        Update: {
          id?: string;
          session_id?: string;
          student_id?: string;
          status?: Database["public"]["Enums"]["booking_status"];
          waitlist_pos?: number | null;
          booked_at?: string;
          canceled_at?: string | null;
          cancel_reason?: string | null;
          checked_in_at?: string | null;
          checked_in_by?: string | null;
          created_at?: string;
          updated_at?: string;
          reposicao_de?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_checked_in_by_fkey";
            columns: ["checked_in_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_reposicao_de_fkey";
            columns: ["reposicao_de"];
            isOneToOne: true;
            referencedRelation: "bookings";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_session_id_fkey";
            columns: ["session_id"];
            isOneToOne: false;
            referencedRelation: "class_sessions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_student_id_fkey";
            columns: ["student_id"];
            isOneToOne: false;
            referencedRelation: "students";
            referencedColumns: ["profile_id"];
          },
        ];
      };

      class_enrollments: {
        Row: {
          id: string;
          class_id: string;
          student_id: string;
          enrolled_at: string;
          is_active: boolean;
          notes: string | null;
        };
        Insert: {
          id?: string;
          class_id: string;
          student_id: string;
          enrolled_at?: string;
          is_active?: boolean;
          notes?: string | null;
        };
        Update: {
          id?: string;
          class_id?: string;
          student_id?: string;
          enrolled_at?: string;
          is_active?: boolean;
          notes?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "class_enrollments_class_id_fkey";
            columns: ["class_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "class_enrollments_student_id_fkey";
            columns: ["student_id"];
            isOneToOne: false;
            referencedRelation: "students";
            referencedColumns: ["profile_id"];
          },
        ];
      };

      class_meetings: {
        Row: {
          id: string;
          class_id: string;
          weekday: number;
          start_time: string;
          duration_min: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          class_id: string;
          weekday: number;
          start_time: string;
          duration_min?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          class_id?: string;
          weekday?: number;
          start_time?: string;
          duration_min?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "class_meetings_class_id_fkey";
            columns: ["class_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
        ];
      };

      class_sessions: {
        Row: {
          id: string;
          schedule_id: string | null;
          teacher_id: string | null;
          room_id: string | null;
          starts_at: string;
          ends_at: string;
          capacity: number;
          level: Database["public"]["Enums"]["class_level"];
          status: Database["public"]["Enums"]["session_status"];
          cancel_reason: string | null;
          teacher_notes: string | null;
          created_at: string;
          updated_at: string;
          title: string | null;
          class_id: string | null;
        };
        Insert: {
          id?: string;
          schedule_id?: string | null;
          teacher_id?: string | null;
          room_id?: string | null;
          starts_at: string;
          ends_at: string;
          capacity: number;
          level?: Database["public"]["Enums"]["class_level"];
          status?: Database["public"]["Enums"]["session_status"];
          cancel_reason?: string | null;
          teacher_notes?: string | null;
          created_at?: string;
          updated_at?: string;
          title?: string | null;
          class_id?: string | null;
        };
        Update: {
          id?: string;
          schedule_id?: string | null;
          teacher_id?: string | null;
          room_id?: string | null;
          starts_at?: string;
          ends_at?: string;
          capacity?: number;
          level?: Database["public"]["Enums"]["class_level"];
          status?: Database["public"]["Enums"]["session_status"];
          cancel_reason?: string | null;
          teacher_notes?: string | null;
          created_at?: string;
          updated_at?: string;
          title?: string | null;
          class_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "class_sessions_class_id_fkey";
            columns: ["class_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "class_sessions_room_id_fkey";
            columns: ["room_id"];
            isOneToOne: false;
            referencedRelation: "rooms";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "class_sessions_teacher_id_fkey";
            columns: ["teacher_id"];
            isOneToOne: false;
            referencedRelation: "teachers";
            referencedColumns: ["profile_id"];
          },
        ];
      };

      classes: {
        Row: {
          id: string;
          name: string;
          teacher_id: string | null;
          room_id: string | null;
          capacity: number;
          level: Database["public"]["Enums"]["class_level"];
          valid_from: string;
          valid_until: string | null;
          is_active: boolean;
          notes: string | null;
          created_at: string;
          updated_at: string;
          color: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          teacher_id?: string | null;
          room_id?: string | null;
          capacity?: number;
          level?: Database["public"]["Enums"]["class_level"];
          valid_from?: string;
          valid_until?: string | null;
          is_active?: boolean;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
          color?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          teacher_id?: string | null;
          room_id?: string | null;
          capacity?: number;
          level?: Database["public"]["Enums"]["class_level"];
          valid_from?: string;
          valid_until?: string | null;
          is_active?: boolean;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
          color?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "classes_room_id_fkey";
            columns: ["room_id"];
            isOneToOne: false;
            referencedRelation: "rooms";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "classes_teacher_id_fkey";
            columns: ["teacher_id"];
            isOneToOne: false;
            referencedRelation: "teachers";
            referencedColumns: ["profile_id"];
          },
        ];
      };

      invites: {
        Row: {
          id: string;
          token: string;
          role: Database["public"]["Enums"]["app_role"];
          label: string | null;
          created_by: string | null;
          expires_at: string;
          max_uses: number | null;
          uses: number;
          revoked_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          token: string;
          role: Database["public"]["Enums"]["app_role"];
          label?: string | null;
          created_by?: string | null;
          expires_at: string;
          max_uses?: number | null;
          uses?: number;
          revoked_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          token?: string;
          role?: Database["public"]["Enums"]["app_role"];
          label?: string | null;
          created_by?: string | null;
          expires_at?: string;
          max_uses?: number | null;
          uses?: number;
          revoked_at?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "invites_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };

      payments: {
        Row: {
          id: string;
          student_id: string;
          amount: number;
          status: Database["public"]["Enums"]["payment_status"];
          method: Database["public"]["Enums"]["payment_method"] | null;
          due_date: string;
          paid_at: string | null;
          external_id: string | null;
          receipt_url: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
          class_id: string | null;
          reference_month: string | null;
          proportion: number | null;
          reminded_at: string | null;
        };
        Insert: {
          id?: string;
          student_id: string;
          amount: number;
          status?: Database["public"]["Enums"]["payment_status"];
          method?: Database["public"]["Enums"]["payment_method"] | null;
          due_date: string;
          paid_at?: string | null;
          external_id?: string | null;
          receipt_url?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
          class_id?: string | null;
          reference_month?: string | null;
          proportion?: number | null;
          reminded_at?: string | null;
        };
        Update: {
          id?: string;
          student_id?: string;
          amount?: number;
          status?: Database["public"]["Enums"]["payment_status"];
          method?: Database["public"]["Enums"]["payment_method"] | null;
          due_date?: string;
          paid_at?: string | null;
          external_id?: string | null;
          receipt_url?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
          class_id?: string | null;
          reference_month?: string | null;
          proportion?: number | null;
          reminded_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "payments_class_id_fkey";
            columns: ["class_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_student_id_fkey";
            columns: ["student_id"];
            isOneToOne: false;
            referencedRelation: "students";
            referencedColumns: ["profile_id"];
          },
        ];
      };

      pending_admins: {
        Row: {
          email: string;
          username: string | null;
          created_at: string;
          note: string | null;
        };
        Insert: {
          email: string;
          username?: string | null;
          created_at?: string;
          note?: string | null;
        };
        Update: {
          email?: string;
          username?: string | null;
          created_at?: string;
          note?: string | null;
        };
        Relationships: [];
      };

      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string | null;
          phone: string | null;
          avatar_url: string | null;
          birth_date: string | null;
          document_id: string | null;
          address: Json | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
          must_change_password: boolean;
          username: string | null;
          health_notes: string | null;
          social_name: string | null;
          health_conditions: string[];
          gender: string | null;
          image_consent: boolean | null;
          image_consent_at: string | null;
        };
        Insert: {
          id: string;
          full_name?: string;
          email?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          birth_date?: string | null;
          document_id?: string | null;
          address?: Json | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          must_change_password?: boolean;
          username?: string | null;
          health_notes?: string | null;
          social_name?: string | null;
          health_conditions?: string[];
          gender?: string | null;
          image_consent?: boolean | null;
          image_consent_at?: string | null;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          birth_date?: string | null;
          document_id?: string | null;
          address?: Json | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          must_change_password?: boolean;
          username?: string | null;
          health_notes?: string | null;
          social_name?: string | null;
          health_conditions?: string[];
          gender?: string | null;
          image_consent?: boolean | null;
          image_consent_at?: string | null;
        };
        Relationships: [];
      };

      rooms: {
        Row: {
          id: string;
          name: string;
          capacity: number;
          notes: string | null;
          is_active: boolean;
          created_at: string;
          is_outdoor: boolean;
          address: Json | null;
          color: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          capacity: number;
          notes?: string | null;
          is_active?: boolean;
          created_at?: string;
          is_outdoor?: boolean;
          address?: Json | null;
          color?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          capacity?: number;
          notes?: string | null;
          is_active?: boolean;
          created_at?: string;
          is_outdoor?: boolean;
          address?: Json | null;
          color?: string | null;
        };
        Relationships: [];
      };

      students: {
        Row: {
          profile_id: string;
          emergency_contact: Json | null;
          goals: string | null;
          experience_level: Database["public"]["Enums"]["class_level"];
          how_found_us: string | null;
          start_date: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
          monthly_price: number | null;
          due_day: number | null;
        };
        Insert: {
          profile_id: string;
          emergency_contact?: Json | null;
          goals?: string | null;
          experience_level?: Database["public"]["Enums"]["class_level"];
          how_found_us?: string | null;
          start_date?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          monthly_price?: number | null;
          due_day?: number | null;
        };
        Update: {
          profile_id?: string;
          emergency_contact?: Json | null;
          goals?: string | null;
          experience_level?: Database["public"]["Enums"]["class_level"];
          how_found_us?: string | null;
          start_date?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          monthly_price?: number | null;
          due_day?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "students_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };

      teachers: {
        Row: {
          profile_id: string;
          bio: string | null;
          specialties: string[];
          certifications: string[];
          session_rate: number | null;
          hired_at: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          profile_id: string;
          bio?: string | null;
          specialties?: string[];
          certifications?: string[];
          session_rate?: number | null;
          hired_at?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          profile_id?: string;
          bio?: string | null;
          specialties?: string[];
          certifications?: string[];
          session_rate?: number | null;
          hired_at?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "teachers_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };

      user_roles: {
        Row: {
          user_id: string;
          role: Database["public"]["Enums"]["app_role"];
          granted_at: string;
        };
        Insert: {
          user_id: string;
          role: Database["public"]["Enums"]["app_role"];
          granted_at?: string;
        };
        Update: {
          user_id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          granted_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };

    };
    Views: {
      v_aulas_do_aluno: {
        Row: {
          booking_id: string | null;
          student_id: string | null;
          presenca: Database["public"]["Enums"]["booking_status"] | null;
          session_id: string | null;
          starts_at: string | null;
          ends_at: string | null;
          status_aula: Database["public"]["Enums"]["session_status"] | null;
          cancel_reason: string | null;
          class_id: string | null;
          turma: string | null;
          sala: string | null;
          cor: string | null;
          is_outdoor: boolean | null;
          professor: string | null;
          situacao: string | null;
          reposta_na_turma: string | null;
          reposta_em: string | null;
          repoe_a_turma: string | null;
          repoe_a_aula_de: string | null;
        };
        Relationships: [];
      };

      v_ficha_completa: {
        Row: {
          student_id: string | null;
          full_name: string | null;
          social_name: string | null;
          email: string | null;
          phone: string | null;
          document_id: string | null;
          gender: string | null;
          birth_date: string | null;
          address: Json | null;
          health_conditions: string[] | null;
          health_notes: string | null;
          must_change_password: boolean | null;
          perfil_ativo: boolean | null;
          start_date: string | null;
          experience_level: Database["public"]["Enums"]["class_level"] | null;
          emergency_contact: Json | null;
          goals: string | null;
          how_found_us: string | null;
          aluno_ativo: boolean | null;
          turmas: number | null;
          ja_pagou: number | null;
          em_aberto: number | null;
        };
        Relationships: [];
      };

      v_ficha_do_aluno: {
        Row: {
          student_id: string | null;
          nome: string | null;
          nome_completo: string | null;
          health_conditions: string[] | null;
          health_notes: string | null;
        };
        Relationships: [];
      };

      v_frequencia: {
        Row: {
          student_id: string | null;
          class_id: string | null;
          aulas_com_registro: number | null;
          presencas: number | null;
          faltas: number | null;
          percentual: number | null;
          reposicoes: number | null;
        };
        Relationships: [];
      };

      v_frequencia_mensal: {
        Row: {
          student_id: string | null;
          mes: string | null;
          presencas: number | null;
          faltas: number | null;
          reposicoes: number | null;
        };
        Relationships: [];
      };

      v_grade_semanal: {
        Row: {
          meeting_id: string | null;
          class_id: string | null;
          turma: string | null;
          weekday: number | null;
          start_time: string | null;
          duration_min: number | null;
          capacity: number | null;
          is_active: boolean | null;
          sala: string | null;
          is_outdoor: boolean | null;
          cor: string | null;
          teacher_id: string | null;
          professor: string | null;
          professor_chamado: string | null;
          matriculados: number | null;
          cor_turma: string | null;
        };
        Relationships: [];
      };

      v_mensalidades: {
        Row: {
          id: string | null;
          student_id: string | null;
          aluno: string | null;
          full_name: string | null;
          phone: string | null;
          cpf: string | null;
          mensalidade: number | null;
          turmas: string | null;
          reference_month: string | null;
          proportion: number | null;
          amount: number | null;
          status: Database["public"]["Enums"]["payment_status"] | null;
          due_date: string | null;
          paid_at: string | null;
          reminded_at: string | null;
          method: Database["public"]["Enums"]["payment_method"] | null;
          notes: string | null;
        };
        Relationships: [];
      };

      v_presenca_mensal: {
        Row: {
          student_id: string | null;
          mes: string | null;
          presencas: number | null;
          faltas: number | null;
          reposicoes: number | null;
        };
        Relationships: [];
      };

      v_presencas: {
        Row: {
          booking_id: string | null;
          student_id: string | null;
          session_id: string | null;
          status: Database["public"]["Enums"]["booking_status"] | null;
          reposicao_de: string | null;
          class_id: string | null;
          starts_at: string | null;
          reposta_por: string | null;
          situacao: string | null;
        };
        Relationships: [];
      };

      v_relatorio_bairros: {
        Row: {
          bairro: string | null;
          cidade: string | null;
          alunos: number | null;
        };
        Relationships: [];
      };

      v_relatorio_caixa: {
        Row: {
          mes: string | null;
          cobrancas: number | null;
          previsto: number | null;
          recebido: number | null;
          em_aberto: number | null;
          pagas: number | null;
          vencidas: number | null;
        };
        Relationships: [];
      };

      v_relatorio_genero: {
        Row: {
          genero: string | null;
          alunos: number | null;
        };
        Relationships: [];
      };

      v_relatorio_idade: {
        Row: {
          faixa: string | null;
          alunos: number | null;
        };
        Relationships: [];
      };

      v_relatorio_presenca: {
        Row: {
          student_id: string | null;
          aluno: string | null;
          presencas: number | null;
          faltas: number | null;
          percentual: number | null;
          reposicoes: number | null;
        };
        Relationships: [];
      };

      v_session_availability: {
        Row: {
          session_id: string | null;
          title: string | null;
          starts_at: string | null;
          ends_at: string | null;
          status: Database["public"]["Enums"]["session_status"] | null;
          level: Database["public"]["Enums"]["class_level"] | null;
          class_id: string | null;
          turma: string | null;
          room: string | null;
          is_outdoor: boolean | null;
          cor: string | null;
          teacher_id: string | null;
          teacher_name: string | null;
          teacher_chamado: string | null;
          capacity: number | null;
          booked_count: number | null;
          spots_left: number | null;
          waitlist_count: number | null;
        };
        Relationships: [];
      };

    };
    Functions: {
      abrir_chamada: {
        Args: { turma: string; dia: string };
        Returns: string;
      };
      ajustar_proporcao: {
        Args: { cobranca: string; fracao: number };
        Returns: undefined;
      };
      alunos_para_reposicao: {
        Args: { aula: string; busca: string };
        Returns: { student_id: string | null; nome: string | null; turmas: string | null }[];
      };
      aulas_para_repor: {
        Args: { aluno: string };
        Returns: { origem: string | null; turma: string | null; turma_nome: string | null; quando: string | null; dia: string | null; tipo: string | null }[];
      };
      consumir_convite: {
        Args: { token_convite: string };
        Returns: Database["public"]["Enums"]["app_role"];
      };
      contexto_de_reposicao: {
        Args: { aula: string };
        Returns: { booking_id: string | null; tipo: string | null; outra_turma: string | null; outra_data: string | null }[];
      };
      criar_aula_extra: {
        Args: { turma: string; dia: string; hora: string; duracao?: number; observacao?: string };
        Returns: string;
      };
      desfazer_reposicao: {
        Args: { visita: string };
        Returns: undefined;
      };
      excluir_turma: {
        Args: { turma: string };
        Returns: undefined;
      };
      fracao_do_mes: {
        Args: { entrada: string };
        Returns: number;
      };
      generate_sessions: {
        Args: { range_start: string; range_end: string };
        Returns: number;
      };
      gerar_mensalidades: {
        Args: { mes?: string };
        Returns: number;
      };
      has_role: {
        Args: { check_role: string };
        Returns: boolean;
      };
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      is_student: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      is_teacher: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      reativar_aula: {
        Args: { aula: string };
        Returns: undefined;
      };
      registrar_reposicao: {
        Args: { aula: string; aluno: string; origem?: string; turma_origem?: string; dia_origem?: string };
        Returns: string;
      };
      suspender_aula: {
        Args: { aula: string; motivo?: string };
        Returns: undefined;
      };
      teaches_student: {
        Args: { target_student: string };
        Returns: boolean;
      };
      vencimento_da_mensalidade: {
        Args: { mes: string; entrada: string; dia?: number };
        Returns: string;
      };
    };
    Enums: {
      app_role: "admin" | "teacher" | "student";
      booking_status: "booked" | "waitlisted" | "attended" | "no_show" | "canceled";
      class_level: "todos" | "iniciante" | "intermediario" | "avancado";
      payment_method: "pix" | "credit_card" | "debit_card" | "cash" | "bank_transfer" | "other";
      payment_status: "pending" | "paid" | "overdue" | "refunded" | "canceled";
      plan_period: "single" | "pack" | "monthly" | "quarterly" | "semiannual" | "annual";
      session_status: "scheduled" | "completed" | "canceled";
      subscription_status: "pending" | "active" | "paused" | "expired" | "canceled";
    };
    CompositeTypes: Record<string, never>;
  };
};

/* --- atalhos --- */
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type Inserts<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type Updates<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
export type Views<T extends keyof Database["public"]["Views"]> =
  Database["public"]["Views"][T]["Row"];
