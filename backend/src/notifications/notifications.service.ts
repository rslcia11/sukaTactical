import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private resend: Resend | null = null;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get('RESEND_API_KEY');
    if (apiKey) {
      this.resend = new Resend(apiKey);
    }
  }

  async sendEmail(to: string, subject: string, html: string) {
    if (!this.resend) {
      this.logger.warn('Resend not configured, skipping email');
      return null;
    }

    try {
      const result = await this.resend.emails.send({
        from: this.configService.get('EMAIL_FROM') || 'onboarding@resend.dev',
        to,
        subject,
        html,
      });
      this.logger.log(`Email sent to ${to}: ${result.data?.id}`);
      return result;
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}`, error);
      throw error;
    }
  }

  async sendOrderConfirmation(email: string, order: any) {
    const html = `
      <h1>Confirmación de Pedido</h1>
      <p>Tu pedido #${order.id.slice(0, 8)} ha sido recibido.</p>
      <h2>Detalles del Pedido:</h2>
      <ul>
        ${order.items.map((item: any) => `
          <li>${item.productName} x${item.quantity} - $${item.unitPrice}</li>
        `).join('')}
      </ul>
      <p><strong>Total: $${order.total}</strong></p>
      <p>Gracias por tu compra!</p>
    `;
    return this.sendEmail(email, 'Confirmación de Pedido', html);
  }

  async sendOrderStatusUpdate(email: string, order: any, status: string) {
    const statusMessages: Record<string, string> = {
      CONFIRMED: 'Tu pedido ha sido confirmado',
      PROCESSING: 'Tu pedido está siendo preparado',
      SHIPPED: 'Tu pedido ha sido enviado',
      DELIVERED: 'Tu pedido ha sido entregado',
      CANCELLED: 'Tu pedido ha sido cancelado',
    };

    const html = `
      <h1>Actualización de Pedido</h1>
      <p>${statusMessages[status] || `Tu pedido ahora está en estado: ${status}`}</p>
      <p>Pedido #${order.id.slice(0, 8)}</p>
    `;
    return this.sendEmail(email, `Actualización de Pedido - ${status}`, html);
  }

  async sendWelcomeEmail(email: string, name: string) {
    const html = `
      <h1>Bienvenido a Tactical Store!</h1>
      <p>Hola ${name},</p>
      <p>Gracias por registrarte. Estamos orgullosos de equiparte para cada misión.</p>
      <p>Explora nuestro catálogo y encuentra el equipo tactico que necesitas.</p>
    `;
    return this.sendEmail(email, 'Bienvenido a Tactical Store', html);
  }

  async notifyAdmin(newOrder: any) {
    const adminEmail = this.configService.get('ADMIN_EMAIL');
    if (!adminEmail) return;

    const html = `
      <h1>Nuevo Pedido!</h1>
      <p>Se ha realizado un nuevo pedido #${newOrder.id.slice(0, 8)}</p>
      <p>Cliente: ${newOrder.user?.name} (${newOrder.user?.email})</p>
      <p>Total: $${newOrder.total}</p>
      <p>Método de pago: ${newOrder.paymentMethod}</p>
    `;
    return this.sendEmail(adminEmail, 'Nuevo Pedido - Tactical Store', html);
  }
}