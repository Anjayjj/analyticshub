export interface EmailMessage {
  to: string;
  from: string;
  subject: string;
  html?: string;
  text?: string;
  headers?: Record<string, string>;
}

export interface EmailProvider {
  send(message: EmailMessage): Promise<{ success: boolean; messageId?: string; error?: string }>;
  sendTemplate(
    templateName: string,
    to: string,
    data: Record<string, unknown>
  ): Promise<{ success: boolean; messageId?: string; error?: string }>;
  verifyConnection(): Promise<boolean>;
}

export interface EmailTemplate {
  name: string;
  subject: string;
  html: string;
  text: string;
}

export interface TemplateContext {
  platformName: string;
  supportEmail: string;
  year: number;
}
