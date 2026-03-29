import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async getPaymentMethods() {
    return this.prisma.paymentMethod.findMany({
      where: { isActive: true },
      include: { bankAccounts: { where: { isActive: true } } },
    });
  }

  async updateOrderPayment(orderId: string, data: {
    paymentReference?: string;
    paymentStatus?: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  }) {
    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        paymentReference: data.paymentReference,
        paymentStatus: data.paymentStatus,
        ...(data.paymentStatus === 'PAID' && { paidAt: new Date() }),
      },
    });
  }

  async createPaymentMethod(data: {
    name: string;
    type: 'TRANSFER' | 'CARD' | 'CASH';
    description?: string;
    isAvailableFor?: ('PICKUP_IN_STORE' | 'SHIPPING_WITHIN_CITY' | 'SHIPPING_OUTSIDE_CITY')[];
  }) {
    return this.prisma.paymentMethod.create({
      data: {
        name: data.name,
        type: data.type,
        description: data.description,
        isActive: true,
        isAvailableFor: data.isAvailableFor || ['PICKUP_IN_STORE', 'SHIPPING_WITHIN_CITY', 'SHIPPING_OUTSIDE_CITY'],
      },
    });
  }

  async createBankAccount(paymentMethodId: string, data: {
    bankName: string;
    accountNumber: string;
    accountType: string;
    accountHolder: string;
    ciRuc?: string;
  }) {
    return this.prisma.bankAccount.create({
      data: {
        paymentMethodId,
        bankName: data.bankName,
        accountNumber: data.accountNumber,
        accountType: data.accountType,
        accountHolder: data.accountHolder,
        ciRuc: data.ciRuc,
        isActive: true,
      },
    });
  }
}