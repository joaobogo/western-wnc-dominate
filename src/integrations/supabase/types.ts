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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      blog_drafts: {
        Row: {
          content_html: string | null
          content_markdown: string | null
          created_at: string
          excerpt: string | null
          faq_json_ld: Json | null
          hero_image_url: string | null
          id: string
          imported_at: string
          json_ld: Json | null
          keywords: NonNullable<Json>
          language_code: string | null
          meta_description: string | null
          organization_website: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          seed_keyword: string | null
          slug: string | null
          source: string
          source_article_id: string
          source_created_at: string | null
          source_payload: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_html?: string | null
          content_markdown?: string | null
          created_at?: string
          excerpt?: string | null
          faq_json_ld?: Json | null
          hero_image_url?: string | null
          id?: string
          imported_at?: string
          json_ld?: Json | null
          keywords?: NonNullable<Json>
          language_code?: string | null
          meta_description?: string | null
          organization_website?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          seed_keyword?: string | null
          slug?: string | null
          source?: string
          source_article_id: string
          source_created_at?: string | null
          source_payload?: NonNullable<Json>
          title: string
          updated_at?: string
        }
        Update: {
          content_html?: string | null
          content_markdown?: string | null
          created_at?: string
          excerpt?: string | null
          faq_json_ld?: Json | null
          hero_image_url?: string | null
          id?: string
          imported_at?: string
          json_ld?: Json | null
          keywords?: NonNullable<Json>
          language_code?: string | null
          meta_description?: string | null
          organization_website?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          seed_keyword?: string | null
          slug?: string | null
          source?: string
          source_article_id?: string
          source_created_at?: string | null
          source_payload?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      chatbot_conversations: {
        Row: {
          alert_email_exhausted_at: string | null
          alert_email_sent_at: string | null
          consent_given: boolean | null
          consent_text: string | null
          contact_path: string | null
          converted_to_lead: boolean | null
          created_at: string
          email: string | null
          full_transcript: Json | null
          id: string
          jobtread_alerted: boolean
          jobtread_error_message: string | null
          jobtread_exhausted_at: string | null
          jobtread_id: string | null
          jobtread_last_attempt_at: string | null
          jobtread_next_retry_at: string | null
          jobtread_progress: Json | null
          jobtread_retry_count: number
          jobtread_sync_status: string
          jobtread_synced: boolean
          lead_id: string | null
          name: string | null
          page_url: string | null
          phone: string | null
          project_type: string | null
          property_town: string | null
          recommended_next_step: string | null
          referrer: string | null
          service_category: string | null
          session_id: string | null
          summary: string | null
          updated_at: string
          urgency: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          consent_given?: boolean | null
          consent_text?: string | null
          contact_path?: string | null
          converted_to_lead?: boolean | null
          created_at?: string
          email?: string | null
          full_transcript?: Json | null
          id?: string
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string
          jobtread_synced?: boolean
          lead_id?: string | null
          name?: string | null
          page_url?: string | null
          phone?: string | null
          project_type?: string | null
          property_town?: string | null
          recommended_next_step?: string | null
          referrer?: string | null
          service_category?: string | null
          session_id?: string | null
          summary?: string | null
          updated_at?: string
          urgency?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          consent_given?: boolean | null
          consent_text?: string | null
          contact_path?: string | null
          converted_to_lead?: boolean | null
          created_at?: string
          email?: string | null
          full_transcript?: Json | null
          id?: string
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string
          jobtread_synced?: boolean
          lead_id?: string | null
          name?: string | null
          page_url?: string | null
          phone?: string | null
          project_type?: string | null
          property_town?: string | null
          recommended_next_step?: string | null
          referrer?: string | null
          service_category?: string | null
          session_id?: string | null
          summary?: string | null
          updated_at?: string
          urgency?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chatbot_conversations_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_requests: {
        Row: {
          alert_email_exhausted_at: string | null
          alert_email_sent_at: string | null
          budget_range: string | null
          conversation_log: Json | null
          created_at: string
          email: string | null
          has_plans: boolean | null
          id: string
          insurance_status: string | null
          jobtread_alerted: boolean
          jobtread_error_message: string | null
          jobtread_exhausted_at: string | null
          jobtread_id: string | null
          jobtread_last_attempt_at: string | null
          jobtread_next_retry_at: string | null
          jobtread_payload: Json | null
          jobtread_progress: Json | null
          jobtread_retry_count: number
          jobtread_sync_status: string | null
          jobtread_synced: boolean
          lead_score: number | null
          metadata: Json | null
          name: string | null
          phone: string | null
          project_description: string | null
          project_type: string | null
          property_type: string | null
          service_category: string | null
          source: string | null
          status: string | null
          timeline: string | null
          town: string | null
          urgency: string | null
        }
        ComputedFields: never
        Insert: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          budget_range?: string | null
          conversation_log?: Json | null
          created_at?: string
          email?: string | null
          has_plans?: boolean | null
          id?: string
          insurance_status?: string | null
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string | null
          jobtread_synced?: boolean
          lead_score?: number | null
          metadata?: Json | null
          name?: string | null
          phone?: string | null
          project_description?: string | null
          project_type?: string | null
          property_type?: string | null
          service_category?: string | null
          source?: string | null
          status?: string | null
          timeline?: string | null
          town?: string | null
          urgency?: string | null
        }
        Update: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          budget_range?: string | null
          conversation_log?: Json | null
          created_at?: string
          email?: string | null
          has_plans?: boolean | null
          id?: string
          insurance_status?: string | null
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string | null
          jobtread_synced?: boolean
          lead_score?: number | null
          metadata?: Json | null
          name?: string | null
          phone?: string | null
          project_description?: string | null
          project_type?: string | null
          property_type?: string | null
          service_category?: string | null
          source?: string | null
          status?: string | null
          timeline?: string | null
          town?: string | null
          urgency?: string | null
        }
        Relationships: []
      }
      conversion_events: {
        Row: {
          created_at: string
          element_id: string | null
          event_type: string
          id: string
          label: string | null
          metadata: Json | null
          path: string
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          element_id?: string | null
          event_type: string
          id?: string
          label?: string | null
          metadata?: Json | null
          path: string
          session_id?: string | null
        }
        Update: {
          created_at?: string
          element_id?: string | null
          event_type?: string
          id?: string
          label?: string | null
          metadata?: Json | null
          path?: string
          session_id?: string | null
        }
        Relationships: []
      }
      deploy_drift_alerts: {
        Row: {
          created_at: string
          deployed_commit: string
          expected_commit: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deployed_commit: string
          expected_commit: string
          id?: string
        }
        Update: {
          created_at?: string
          deployed_commit?: string
          expected_commit?: string
          id?: string
        }
        Relationships: []
      }
      designer_leads: {
        Row: {
          alert_email_exhausted_at: string | null
          alert_email_sent_at: string | null
          created_at: string
          design_id: string | null
          email: string
          gdpr_consent: boolean | null
          id: string
          jobtread_alerted: boolean
          jobtread_error_message: string | null
          jobtread_exhausted_at: string | null
          jobtread_id: string | null
          jobtread_last_attempt_at: string | null
          jobtread_next_retry_at: string | null
          jobtread_payload: Json | null
          jobtread_progress: Json | null
          jobtread_retry_count: number
          jobtread_sync_status: string | null
          jobtread_synced: boolean
          name: string
          phone: string | null
          source: string | null
          timeline: string | null
          town: string | null
        }
        ComputedFields: never
        Insert: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          created_at?: string
          design_id?: string | null
          email: string
          gdpr_consent?: boolean | null
          id?: string
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string | null
          jobtread_synced?: boolean
          name: string
          phone?: string | null
          source?: string | null
          timeline?: string | null
          town?: string | null
        }
        Update: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          created_at?: string
          design_id?: string | null
          email?: string
          gdpr_consent?: boolean | null
          id?: string
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string | null
          jobtread_synced?: boolean
          name?: string
          phone?: string | null
          source?: string | null
          timeline?: string | null
          town?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "designer_leads_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "roof_designs"
            referencedColumns: ["id"]
          },
        ]
      }
      designer_metrics: {
        Row: {
          created_at: string
          design_id: string | null
          event_type: string
          id: string
          metadata: Json | null
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          design_id?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          session_id?: string | null
        }
        Update: {
          created_at?: string
          design_id?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "designer_metrics_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "roof_designs"
            referencedColumns: ["id"]
          },
        ]
      }
      front_desk_people: {
        Row: {
          active: boolean
          created_at: string
          daily_goal: number
          id: string
          name: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          daily_goal?: number
          id?: string
          name: string
          sort?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          daily_goal?: number
          id?: string
          name?: string
          sort?: number
        }
        Relationships: []
      }
      front_desk_summaries: {
        Row: {
          day: string
          posted_at: string
          totals: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          day: string
          posted_at?: string
          totals?: NonNullable<Json>
        }
        Update: {
          day?: string
          posted_at?: string
          totals?: NonNullable<Json>
        }
        Relationships: []
      }
      intake_leads: {
        Row: {
          address: string | null
          alert_email_exhausted_at: string | null
          alert_email_sent_at: string | null
          appointment: NonNullable<Json>
          best_time: string | null
          breakdown: NonNullable<Json>
          budget_range: string | null
          call_by: string | null
          callback_at: string | null
          callback_done: boolean
          channel: string | null
          created_at: string
          details: string | null
          email: string | null
          first_name: string | null
          flags: NonNullable<Json>
          gates: NonNullable<Json>
          grade: string
          id: string
          idempotency_key: string | null
          job_type: string | null
          jobtread_alerted: boolean
          jobtread_error_message: string | null
          jobtread_exhausted_at: string | null
          jobtread_id: string | null
          jobtread_last_attempt_at: string | null
          jobtread_next_retry_at: string | null
          jobtread_payload: Json | null
          jobtread_progress: Json | null
          jobtread_retry_count: number
          jobtread_sync_status: string
          jobtread_synced: boolean
          last_name: string | null
          location_tier: string | null
          not_offered: boolean
          outcome: string | null
          outcome_at: string | null
          owner_contact: string | null
          owner_name: string | null
          payload: NonNullable<Json>
          phone: string | null
          preferred_contact: string | null
          property_type: string | null
          relationship: string | null
          score: number | null
          score_version: string
          source: string | null
          source_detail: string | null
          spoke_live: boolean
          status: string
          taken_by: string | null
          taken_by_person: string | null
          taken_by_user: string | null
          timing: string | null
          town: string | null
          vendor_call: boolean
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          appointment?: NonNullable<Json>
          best_time?: string | null
          breakdown?: NonNullable<Json>
          budget_range?: string | null
          call_by?: string | null
          callback_at?: string | null
          callback_done?: boolean
          channel?: string | null
          created_at?: string
          details?: string | null
          email?: string | null
          first_name?: string | null
          flags?: NonNullable<Json>
          gates?: NonNullable<Json>
          grade?: string
          id?: string
          idempotency_key?: string | null
          job_type?: string | null
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string
          jobtread_synced?: boolean
          last_name?: string | null
          location_tier?: string | null
          not_offered?: boolean
          outcome?: string | null
          outcome_at?: string | null
          owner_contact?: string | null
          owner_name?: string | null
          payload?: NonNullable<Json>
          phone?: string | null
          preferred_contact?: string | null
          property_type?: string | null
          relationship?: string | null
          score?: number | null
          score_version?: string
          source?: string | null
          source_detail?: string | null
          spoke_live?: boolean
          status?: string
          taken_by?: string | null
          taken_by_person?: string | null
          taken_by_user?: string | null
          timing?: string | null
          town?: string | null
          vendor_call?: boolean
        }
        Update: {
          address?: string | null
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          appointment?: NonNullable<Json>
          best_time?: string | null
          breakdown?: NonNullable<Json>
          budget_range?: string | null
          call_by?: string | null
          callback_at?: string | null
          callback_done?: boolean
          channel?: string | null
          created_at?: string
          details?: string | null
          email?: string | null
          first_name?: string | null
          flags?: NonNullable<Json>
          gates?: NonNullable<Json>
          grade?: string
          id?: string
          idempotency_key?: string | null
          job_type?: string | null
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string
          jobtread_synced?: boolean
          last_name?: string | null
          location_tier?: string | null
          not_offered?: boolean
          outcome?: string | null
          outcome_at?: string | null
          owner_contact?: string | null
          owner_name?: string | null
          payload?: NonNullable<Json>
          phone?: string | null
          preferred_contact?: string | null
          property_type?: string | null
          relationship?: string | null
          score?: number | null
          score_version?: string
          source?: string | null
          source_detail?: string | null
          spoke_live?: boolean
          status?: string
          taken_by?: string | null
          taken_by_person?: string | null
          taken_by_user?: string | null
          timing?: string | null
          town?: string | null
          vendor_call?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "intake_leads_taken_by_person_fkey"
            columns: ["taken_by_person"]
            isOneToOne: false
            referencedRelation: "front_desk_people"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_config: {
        Row: {
          created_at: string
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          value: string
        }
        Update: {
          created_at?: string
          key?: string
          value?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          alert_email_exhausted_at: string | null
          alert_email_sent_at: string | null
          attachments: Json | null
          budget_range: string | null
          chat_summary: string | null
          company_name: string | null
          consent_given: boolean | null
          consent_text: string | null
          created_at: string
          crm_id: string | null
          crm_sync_status: string
          crm_synced: boolean
          email: string | null
          fbclid: string | null
          files_uploaded: Json | null
          first_name: string | null
          first_seen_at: string | null
          full_chat_transcript: Json | null
          gclid: string | null
          has_plans: boolean | null
          id: string
          idempotency_key: string | null
          insurance_status: string | null
          ip_address: string | null
          is_company: boolean
          jobtread_account_id: string | null
          jobtread_alerted: boolean
          jobtread_error_message: string | null
          jobtread_exhausted_at: string | null
          jobtread_id: string | null
          jobtread_last_attempt_at: string | null
          jobtread_next_retry_at: string | null
          jobtread_payload: Json | null
          jobtread_progress: Json | null
          jobtread_retry_count: number
          jobtread_sync_status: string
          jobtread_synced: boolean
          landing_page: string | null
          landing_url: string | null
          last_name: string | null
          lead_score: number | null
          lead_type: string | null
          li_fat_id: string | null
          metadata: Json | null
          msclkid: string | null
          name: string | null
          notes: string | null
          page_path: string | null
          page_url: string | null
          phone: string | null
          photos_uploaded: Json | null
          preferred_contact_method: string | null
          project_description: string | null
          project_type: string | null
          property_address: string | null
          property_county: string | null
          property_state: string | null
          property_town: string | null
          property_type: string | null
          property_zip: string | null
          referrer: string | null
          roofing_issue_type: string | null
          service_category: string | null
          source: string
          source_context: string | null
          status: string
          submitted_at: string | null
          timeline: string | null
          updated_at: string
          urgency: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          attachments?: Json | null
          budget_range?: string | null
          chat_summary?: string | null
          company_name?: string | null
          consent_given?: boolean | null
          consent_text?: string | null
          created_at?: string
          crm_id?: string | null
          crm_sync_status?: string
          crm_synced?: boolean
          email?: string | null
          fbclid?: string | null
          files_uploaded?: Json | null
          first_name?: string | null
          first_seen_at?: string | null
          full_chat_transcript?: Json | null
          gclid?: string | null
          has_plans?: boolean | null
          id?: string
          idempotency_key?: string | null
          insurance_status?: string | null
          ip_address?: string | null
          is_company?: boolean
          jobtread_account_id?: string | null
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string
          jobtread_synced?: boolean
          landing_page?: string | null
          landing_url?: string | null
          last_name?: string | null
          lead_score?: number | null
          lead_type?: string | null
          li_fat_id?: string | null
          metadata?: Json | null
          msclkid?: string | null
          name?: string | null
          notes?: string | null
          page_path?: string | null
          page_url?: string | null
          phone?: string | null
          photos_uploaded?: Json | null
          preferred_contact_method?: string | null
          project_description?: string | null
          project_type?: string | null
          property_address?: string | null
          property_county?: string | null
          property_state?: string | null
          property_town?: string | null
          property_type?: string | null
          property_zip?: string | null
          referrer?: string | null
          roofing_issue_type?: string | null
          service_category?: string | null
          source: string
          source_context?: string | null
          status?: string
          submitted_at?: string | null
          timeline?: string | null
          updated_at?: string
          urgency?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          alert_email_exhausted_at?: string | null
          alert_email_sent_at?: string | null
          attachments?: Json | null
          budget_range?: string | null
          chat_summary?: string | null
          company_name?: string | null
          consent_given?: boolean | null
          consent_text?: string | null
          created_at?: string
          crm_id?: string | null
          crm_sync_status?: string
          crm_synced?: boolean
          email?: string | null
          fbclid?: string | null
          files_uploaded?: Json | null
          first_name?: string | null
          first_seen_at?: string | null
          full_chat_transcript?: Json | null
          gclid?: string | null
          has_plans?: boolean | null
          id?: string
          idempotency_key?: string | null
          insurance_status?: string | null
          ip_address?: string | null
          is_company?: boolean
          jobtread_account_id?: string | null
          jobtread_alerted?: boolean
          jobtread_error_message?: string | null
          jobtread_exhausted_at?: string | null
          jobtread_id?: string | null
          jobtread_last_attempt_at?: string | null
          jobtread_next_retry_at?: string | null
          jobtread_payload?: Json | null
          jobtread_progress?: Json | null
          jobtread_retry_count?: number
          jobtread_sync_status?: string
          jobtread_synced?: boolean
          landing_page?: string | null
          landing_url?: string | null
          last_name?: string | null
          lead_score?: number | null
          lead_type?: string | null
          li_fat_id?: string | null
          metadata?: Json | null
          msclkid?: string | null
          name?: string | null
          notes?: string | null
          page_path?: string | null
          page_url?: string | null
          phone?: string | null
          photos_uploaded?: Json | null
          preferred_contact_method?: string | null
          project_description?: string | null
          project_type?: string | null
          property_address?: string | null
          property_county?: string | null
          property_state?: string | null
          property_town?: string | null
          property_type?: string | null
          property_zip?: string | null
          referrer?: string | null
          roofing_issue_type?: string | null
          service_category?: string | null
          source?: string
          source_context?: string | null
          status?: string
          submitted_at?: string | null
          timeline?: string | null
          updated_at?: string
          urgency?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      missed_calls: {
        Row: {
          called_back: boolean
          called_back_at: string | null
          created_at: string
          id: string
          note: string | null
          person_id: string | null
          person_name: string | null
          phone: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          called_back?: boolean
          called_back_at?: string | null
          created_at?: string
          id?: string
          note?: string | null
          person_id?: string | null
          person_name?: string | null
          phone?: string | null
          user_id?: string
        }
        Update: {
          called_back?: boolean
          called_back_at?: string | null
          created_at?: string
          id?: string
          note?: string | null
          person_id?: string | null
          person_name?: string | null
          phone?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "missed_calls_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "front_desk_people"
            referencedColumns: ["id"]
          },
        ]
      }
      roof_designs: {
        Row: {
          color_hex: string | null
          created_at: string
          finish: string | null
          id: string
          mask_data: Json | null
          material_id: string | null
          material_name: string | null
          original_image_path: string
          result_image_path: string | null
          session_id: string
        }
        ComputedFields: never
        Insert: {
          color_hex?: string | null
          created_at?: string
          finish?: string | null
          id?: string
          mask_data?: Json | null
          material_id?: string | null
          material_name?: string | null
          original_image_path: string
          result_image_path?: string | null
          session_id: string
        }
        Update: {
          color_hex?: string | null
          created_at?: string
          finish?: string | null
          id?: string
          mask_data?: Json | null
          material_id?: string | null
          material_name?: string | null
          original_image_path?: string
          result_image_path?: string | null
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roof_designs_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "roof_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      roof_materials: {
        Row: {
          category: string
          color_hex: string
          color_name: string
          created_at: string
          finish: string | null
          id: string
          is_active: boolean | null
          name: string
          sort_order: number | null
          texture_url: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          color_hex: string
          color_name: string
          created_at?: string
          finish?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          sort_order?: number | null
          texture_url?: string | null
        }
        Update: {
          category?: string
          color_hex?: string
          color_name?: string
          created_at?: string
          finish?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          sort_order?: number | null
          texture_url?: string | null
        }
        Relationships: []
      }
      seo_404_log: {
        Row: {
          created_at: string
          id: string
          metadata: Json | null
          path: string
          referrer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: Json | null
          path: string
          referrer?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: Json | null
          path?: string
          referrer?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      seo_reports: {
        Row: {
          created_at: string
          email_recipient: string | null
          email_status: string | null
          errors: Json | null
          gsc_avg_ctr: number | null
          gsc_avg_position: number | null
          gsc_indexed_pages: number | null
          gsc_top_keywords: Json | null
          gsc_top_pages: Json | null
          gsc_total_clicks: number | null
          gsc_total_impressions: number | null
          id: string
          period_end: string
          period_start: string
          raw_data: Json | null
          sitemap_status: string | null
          sitemap_url_count: number | null
          top_404_paths: Json | null
          total_404s: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_recipient?: string | null
          email_status?: string | null
          errors?: Json | null
          gsc_avg_ctr?: number | null
          gsc_avg_position?: number | null
          gsc_indexed_pages?: number | null
          gsc_top_keywords?: Json | null
          gsc_top_pages?: Json | null
          gsc_total_clicks?: number | null
          gsc_total_impressions?: number | null
          id?: string
          period_end: string
          period_start: string
          raw_data?: Json | null
          sitemap_status?: string | null
          sitemap_url_count?: number | null
          top_404_paths?: Json | null
          total_404s?: number | null
        }
        Update: {
          created_at?: string
          email_recipient?: string | null
          email_status?: string | null
          errors?: Json | null
          gsc_avg_ctr?: number | null
          gsc_avg_position?: number | null
          gsc_indexed_pages?: number | null
          gsc_top_keywords?: Json | null
          gsc_top_pages?: Json | null
          gsc_total_clicks?: number | null
          gsc_total_impressions?: number | null
          id?: string
          period_end?: string
          period_start?: string
          raw_data?: Json | null
          sitemap_status?: string | null
          sitemap_url_count?: number | null
          top_404_paths?: Json | null
          total_404s?: number | null
        }
        Relationships: []
      }
      site_health_checks: {
        Row: {
          alerted: boolean
          build_commit: string | null
          checked_count: number
          created_at: string
          failure_count: number
          failure_key: string | null
          id: string
          ok: boolean
          results: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          alerted?: boolean
          build_commit?: string | null
          checked_count?: number
          created_at?: string
          failure_count?: number
          failure_key?: string | null
          id?: string
          ok: boolean
          results?: NonNullable<Json>
        }
        Update: {
          alerted?: boolean
          build_commit?: string | null
          checked_count?: number
          created_at?: string
          failure_count?: number
          failure_key?: string | null
          id?: string
          ok?: boolean
          results?: NonNullable<Json>
        }
        Relationships: []
      }
      team_members: {
        Row: {
          active: boolean
          created_at: string
          daily_goal: number
          display_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          daily_goal?: number
          display_name: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          daily_goal?: number
          display_name?: string
          user_id?: string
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
        ComputedFields: never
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
      front_desk_team_today: {
        Args: Record<PropertyKey, never>
        Returns: {
          booked: number
          calls: number
          missed: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_front_desk: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "front_desk"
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
      app_role: ["admin", "moderator", "user", "front_desk"],
    },
  },
} as const
