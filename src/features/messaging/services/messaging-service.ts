export interface MessagePayload {
  to: string;
  message: string;
  templateName?: string;
  data?: Record<string, unknown>;
}

export interface MessagingProvider {
  sendMessage(payload: MessagePayload): Promise<{ success: boolean; messageId?: string; error?: string }>;
  sendTemplate(templateName: string, to: string, data: Record<string, unknown>): Promise<{ success: boolean; messageId?: string; error?: string }>;
  getStatus(messageId: string): Promise<{ status: string; error?: string }>;
}

export class MockMessagingProvider implements MessagingProvider {
  async sendMessage(payload: MessagePayload): Promise<{ success: boolean; messageId?: string; error?: string }> {
    return {
      success: true,
      messageId: `mock-${Date.now()}-${Math.random().toString(36).substring(7)}`,
    };
  }

  async sendTemplate(templateName: string, to: string, data: Record<string, unknown>): Promise<{ success: boolean; messageId?: string; error?: string }> {
    return {
      success: true,
      messageId: `mock-${Date.now()}-${Math.random().toString(36).substring(7)}`,
    };
  }

  async getStatus(messageId: string): Promise<{ status: string; error?: string }> {
    return { status: "sent" };
  }
}

export class MessagingService {
  private provider: MessagingProvider;

  constructor(provider: MessagingProvider) {
    this.provider = provider;
  }

  async sendMessage(payload: MessagePayload): Promise<{ success: boolean; messageId?: string; error?: string }> {
    return this.provider.sendMessage(payload);
  }

  async sendTemplate(templateName: string, to: string, data: Record<string, unknown>): Promise<{ success: boolean; messageId?: string; error?: string }> {
    return this.provider.sendTemplate(templateName, to, data);
  }

  async getStatus(messageId: string): Promise<{ status: string; error?: string }> {
    return this.provider.getStatus(messageId);
  }
}
