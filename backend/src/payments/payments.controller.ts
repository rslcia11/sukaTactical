import { Controller, Get, Post, Body, UseGuards, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Get('methods')
  @ApiOperation({ summary: 'Get payment methods (public)' })
  async getPaymentMethods() {
    return this.paymentsService.getPaymentMethods();
  }

  @Post(':orderId/payment')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update order payment' })
  async updatePayment(
    @Param('orderId', ParseUUIDPipe) orderId: string,
    @Body() data: {
      paymentReference?: string;
      paymentStatus?: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
    },
  ) {
    return this.paymentsService.updateOrderPayment(orderId, data);
  }

  @Post('methods')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create payment method (admin only)' })
  async createPaymentMethod(@Body() data: { 
    name: string; 
    type: 'TRANSFER' | 'CARD' | 'CASH'; 
    description?: string;
    isAvailableFor?: ('PICKUP_IN_STORE' | 'SHIPPING_WITHIN_CITY' | 'SHIPPING_OUTSIDE_CITY')[];
  }) {
    return this.paymentsService.createPaymentMethod(data);
  }

  @Post('methods/:methodId/accounts')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create bank account (admin only)' })
  async createBankAccount(
    @Param('methodId', ParseUUIDPipe) methodId: string,
    @Body() data: {
      bankName: string;
      accountNumber: string;
      accountType: string;
      accountHolder: string;
      ciRuc?: string;
    },
  ) {
    return this.paymentsService.createBankAccount(methodId, data);
  }
}