import { Resend } from "resend";
import { EmailProvider, EmailMessage, EmailTemplate, TemplateContext } from "../types/email.types";

export class ResendEmailProvider implements EmailProvider {
  private client: Resend;
  private defaultFrom: string;

  constructor(apiKey: string, defaultFrom: string) {
    this.client = new Resend(apiKey);
    this.defaultFrom = defaultFrom;
  }

  async send(message: EmailMessage): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      const { data, error } = await this.client.emails.send({
        from: message.from || this.defaultFrom,
        to: message.to,
        subject: message.subject,
        html: message.html,
        text: message.text,
        headers: message.headers,
      } as any);

      if (error) {
        return { success: false, error: error.message || "Failed to send email" };
      }

      return { success: true, messageId: data?.id };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
    }
  }

  async sendTemplate(
    templateName: string,
    to: string,
    data: Record<string, unknown>
  ): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const template = emailTemplates[templateName as keyof typeof emailTemplates];
    if (!template) {
      return { success: false, error: `Template ${templateName} not found` };
    }

    const context = data as unknown as TemplateContext;
    const html = renderTemplate(template.html, context);
    const text = renderTemplate(template.text, context);
    const subject = renderTemplate(template.subject, context);

    return this.send({
      to,
      from: this.defaultFrom,
      subject,
      html,
      text,
    });
  }

  async verifyConnection(): Promise<boolean> {
    try {
      const result = await this.client.emails.send({
        from: this.defaultFrom,
        to: this.defaultFrom,
        subject: "Test Email",
        text: "This is a test email to verify the connection.",
      });
      return !result.error;
    } catch {
      return false;
    }
  }
}

function renderTemplate(template: string, context: TemplateContext): string {
  return template
    .replace(/\{\{platformName\}\}/g, context.platformName || "Digital Platform")
    .replace(/\{\{supportEmail\}\}/g, context.supportEmail || "support@example.com")
    .replace(/\{\{year\}\}/g, String(context.year || new Date().getFullYear()));
}

const emailTemplates = {
  welcome: {
    name: "welcome",
    subject: "Welcome to {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Welcome to {{platformName}}</h1>
          <p>Thank you for joining us!</p>
          <p>We're excited to have you on board.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Welcome to {{platformName}}! Thank you for joining us.",
  },
  order_created: {
    name: "order_created",
    subject: "Order Confirmed - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Order Confirmed</h1>
          <p>Your order has been created successfully.</p>
          <p>You will receive a payment confirmation once your payment is processed.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your order has been confirmed. You will receive a payment confirmation once your payment is processed.",
  },
  payment_success: {
    name: "payment_success",
    subject: "Payment Successful - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Payment Successful</h1>
          <p>Your payment has been processed successfully.</p>
          <p>You can now access your purchased products.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your payment has been processed successfully. You can now access your purchased products.",
  },
  payment_failed: {
    name: "payment_failed",
    subject: "Payment Failed - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Payment Failed</h1>
          <p>Your payment could not be processed.</p>
          <p>Please try again or contact support if the issue persists.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your payment could not be processed. Please try again or contact support.",
  },
  payment_expired: {
    name: "payment_expired",
    subject: "Payment Expired - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Payment Expired</h1>
          <p>Your payment session has expired.</p>
          <p>Please place a new order to complete your purchase.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your payment session has expired. Please place a new order to complete your purchase.",
  },
  order_cancelled: {
    name: "order_cancelled",
    subject: "Order Cancelled - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Order Cancelled</h1>
          <p>Your order has been cancelled.</p>
          <p>If you have any questions, please contact support.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your order has been cancelled. If you have any questions, please contact support.",
  },
  order_refunded: {
    name: "order_refunded",
    subject: "Order Refunded - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Order Refunded</h1>
          <p>Your order has been refunded.</p>
          <p>Refunds typically take 5-10 business days to appear in your account.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your order has been refunded. Refunds typically take 5-10 business days to appear in your account.",
  },
  invoice_issued: {
    name: "invoice_issued",
    subject: "Invoice Issued - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Invoice Issued</h1>
          <p>An invoice has been issued for your order.</p>
          <p>You can download it from your dashboard.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "An invoice has been issued for your order. You can download it from your dashboard.",
  },
  license_issued: {
    name: "license_issued",
    subject: "License Key Issued - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>License Key Issued</h1>
          <p>Your license key has been issued.</p>
          <p>You can find it in your dashboard under Licenses.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your license key has been issued. You can find it in your dashboard under Licenses.",
  },
  download_available: {
    name: "download_available",
    subject: "Download Available - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Download Available</h1>
          <p>Your download is now available.</p>
          <p>You can access it from your dashboard.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Your download is now available. You can access it from your dashboard.",
  },
  product_version_updated: {
    name: "product_version_updated",
    subject: "New Version Available - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>New Version Available</h1>
          <p>A new version of your purchased product is now available.</p>
          <p>You can download it from your dashboard.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "A new version of your purchased product is now available. You can download it from your dashboard.",
  },
  password_reset: {
    name: "password_reset",
    subject: "Password Reset Request - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Password Reset Request</h1>
          <p>You have requested to reset your password.</p>
          <p>Please click the link below to reset your password.</p>
          <p><a href="{{resetLink}}">Reset Password</a></p>
          <p>If you did not request this, please ignore this email.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "You have requested to reset your password. Please click the link below to reset your password.",
  },
  security_alert: {
    name: "security_alert",
    subject: "Security Alert - {{platformName}}",
    html: `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1>Security Alert</h1>
          <p>{{message}}</p>
          <p>If you did not perform this action, please contact support immediately.</p>
          <p>Best regards,<br>The {{platformName}} Team</p>
        </body>
      </html>
    `,
    text: "Security Alert: {{message}} If you did not perform this action, please contact support immediately.",
  },
} as const;

export type EmailTemplateName = keyof typeof emailTemplates;
