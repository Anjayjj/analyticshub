import PDFDocument from "pdfkit";
import { InvoiceWithDetails } from "../services/invoice-service";

export interface GenerateInvoicePdfOptions {
  invoice: InvoiceWithDetails;
  logoUrl?: string;
  platformName?: string;
  primaryColor?: string;
}

export class InvoicePdfService {
  async generatePdf(options: GenerateInvoicePdfOptions): Promise<Buffer> {
    const { invoice, logoUrl, platformName = "Digital Platform", primaryColor = "#2563eb" } = options;

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: "A4", margin: 50 });
      const chunks: Buffer[] = [];

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      const order = invoice.order;
      const payment = order.payments.find((p) => p.status === "SUCCESS");

      // Header
      doc.fontSize(20).font("Helvetica-Bold").text(platformName, { align: "center" });
      doc.moveDown();
      doc.fontSize(14).font("Helvetica").text("INVOICE", { align: "center" });
      doc.moveDown(2);

      // Invoice details
      doc.fontSize(10).font("Helvetica-Bold").text("Invoice Number:", { continued: false });
      doc.font("Helvetica").text(invoice.invoiceNumber);
      doc.moveDown();

      doc.font("Helvetica-Bold").text("Date:", { continued: false });
      doc.font("Helvetica").text(new Date(invoice.issuedAt).toLocaleDateString());
      doc.moveDown();

      doc.font("Helvetica-Bold").text("Status:", { continued: false });
      doc.font("Helvetica").text(invoice.status);
      doc.moveDown(2);

      // Bill To
      doc.fontSize(12).font("Helvetica-Bold").text("Bill To:", { underline: true });
      doc.moveDown(0.5);
      doc.fontSize(10).font("Helvetica");
      doc.text(invoice.billingName);
      doc.text(invoice.billingEmail);
      if (invoice.billingCompany) {
        doc.text(invoice.billingCompany);
      }
      if (invoice.billingAddress && typeof invoice.billingAddress === "object") {
        const addr = invoice.billingAddress as Record<string, string>;
        if (addr.address) doc.text(addr.address);
        if (addr.city) doc.text(`${addr.city}${addr.state ? ", " + addr.state : ""} ${addr.postalCode || ""}`);
        if (addr.country) doc.text(addr.country);
      }
      doc.moveDown(2);

      // Items
      doc.fontSize(12).font("Helvetica-Bold").text("Items", { underline: true });
      doc.moveDown(0.5);

      const tableTop = doc.y;
      const col1 = 50;
      const col2 = 300;
      const col3 = 380;
      const col4 = 500;

      doc.font("Helvetica-Bold").fontSize(10);
      doc.text("Product", col1, tableTop);
      doc.text("Qty", col2, tableTop);
      doc.text("Unit Price", col3, tableTop, { align: "right" });
      doc.text("Total", col4, tableTop, { align: "right" });

      doc.moveDown(0.5);
      const itemStartY = doc.y;

      doc.font("Helvetica").fontSize(10);
      order.items.forEach((item: any) => {
        const y = doc.y;
        doc.text(item.productTitleSnapshot, col1, y, { width: 240 });
        doc.text(String(item.quantity), col2, y);
        doc.text(`$${Number(item.unitPrice).toFixed(2)}`, col3, y, { align: "right" });
        doc.text(`$${Number(item.subtotal).toFixed(2)}`, col4, y, { align: "right" });
        doc.moveDown(0.3);
      });

      doc.moveDown(1);

      // Totals
      const totalsStartY = doc.y;
      doc.font("Helvetica").fontSize(10);
      doc.text(`Subtotal: $${Number(order.subtotal).toFixed(2)}`, { align: "right" });
      if (Number(order.discount) > 0) {
        doc.text(`Discount: -$${Number(order.discount).toFixed(2)}`, { align: "right" });
      }
      if (Number(order.tax) > 0) {
        doc.text(`Tax: $${Number(order.tax).toFixed(2)}`, { align: "right" });
      }
      doc.font("Helvetica-Bold").fontSize(12);
      doc.text(`Total: $${Number(order.total).toFixed(2)}`, { align: "right" });
      doc.moveDown(2);

      // Payment info
      doc.fontSize(10).font("Helvetica-Bold").text("Payment Information", { underline: true });
      doc.moveDown(0.5);
      doc.font("Helvetica");
      doc.text(`Method: ${payment?.paymentMethod || payment?.provider || "N/A"}`);
      doc.text(`Payment ID: ${payment?.providerPaymentId || payment?.id || "N/A"}`);
      doc.text(`Status: ${payment?.status || "N/A"}`);
      doc.moveDown(3);

      // Footer
      doc.fontSize(9).font("Helvetica").fillColor("gray");
      doc.text("This is an auto-generated invoice.", { align: "center" });
      doc.text(`Generated on ${new Date().toLocaleString()}`, { align: "center" });

      doc.end();
    });
  }
}
