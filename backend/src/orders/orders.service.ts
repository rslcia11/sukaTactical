import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, UpdateOrderStatusDto } from '../common/dto/common.dto';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(private prisma: PrismaService) {}

  async findAll(userId: string, status?: string, page = 1, limit = 20) {
    const where: any = userId ? { userId } : {};
    if (status) {
      where.status = status;
    }

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: {
          items: {
            include: {
              product: true,
              productVariant: true,
            },
          },
          city: true,
          paymentMethod: true,
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.order.count({ where }),
    ]);

    return {
      data: orders,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrevious: page > 1,
      },
    };
  }

  async findById(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
            productVariant: true,
          },
        },
        city: true,
        user: true,
        paymentMethod: true,
      },
    });
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async create(userId: string, data: CreateOrderDto) {
    this.logger.log(`Creating order for user ${userId}`);

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: userId },
      });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      const items = await Promise.all(
        data.items.map(async (item) => {
          const product = await tx.product.findUnique({
            where: { id: item.productId },
          });
          if (!product) {
            throw new NotFoundException(`Product ${item.productId} not found`);
          }
          
          let variant = null;
          if (item.variantId) {
            variant = await tx.productVariant.findUnique({
              where: { id: item.variantId },
            });
            if (!variant || variant.stockQty < item.quantity) {
              throw new BadRequestException(`Insufficient stock for variant`);
            }
            
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: { stockQty: { decrement: item.quantity } },
            });
          }

          const unitPrice = Number(product.salePrice);
          return {
            productId: item.productId,
            productVariantId: item.variantId || '',
            quantity: item.quantity,
            productName: product.name,
            variantInfo: variant ? `${variant.size || ''} ${variant.color || ''}`.trim() : null,
            salePrice: unitPrice,
            costPrice: Number(product.costPrice),
            subtotal: unitPrice * item.quantity,
          };
        }),
      );

      let discount = 0;
      let couponCode = null;
      if (data.couponCode) {
        const coupon = await tx.coupon.findFirst({
          where: {
            code: data.couponCode,
            isActive: true,
            expiresAt: { gte: new Date() },
          },
        });
        if (coupon) {
          const subtotal = items.reduce((sum, i) => sum + i.subtotal, 0);
          couponCode = data.couponCode;
          discount = coupon.type === 'PERCENTAGE'
            ? subtotal * (Number(coupon.value) / 100)
            : Number(coupon.value);
          
          await tx.coupon.update({
            where: { id: coupon.id },
            data: { usedCount: { increment: 1 } },
          });
        }
      }

      const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      const order = await tx.order.create({
        data: {
          orderNumber,
          userId,
          status: 'PENDING',
          paymentStatus: 'PENDING',
          deliveryType: data.deliveryType,
          shippingAddress: data.shippingAddress,
          cityId: data.cityId,
          reference: data.reference,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          customerEmail: data.customerEmail,
          notes: data.notes,
          paymentMethodId: data.paymentMethodId,
          subtotal,
          discount,
          total: subtotal - discount,
          couponCode,
          items: {
            create: items,
          },
        },
        include: {
          items: {
            include: {
              product: true,
              productVariant: true,
            },
          },
          city: true,
          paymentMethod: true,
        },
      });

      this.logger.log(`Order ${order.orderNumber} created successfully`);
      return order;
    });
  }

  async updateStatus(id: string, status: UpdateOrderStatusDto['status']) {
    this.logger.log(`Updating order ${id} status to ${status}`);

    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id },
        include: { items: true, user: true },
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      const updateData: any = { status };
      
      if (status === 'CANCELLED') {
        updateData.cancelledAt = new Date();
        
        for (const item of order.items) {
          if (item.productVariantId) {
            await tx.productVariant.update({
              where: { id: item.productVariantId },
              data: { stockQty: { increment: item.quantity } },
            });
          }
        }
        
        if (order.couponCode) {
          await tx.coupon.updateMany({
            where: { code: order.couponCode },
            data: { usedCount: { decrement: 1 } },
          });
        }
      } else if (status === 'DELIVERED') {
        updateData.deliveredAt = new Date();
      } else if (status === 'PROCESSING') {
        updateData.paidAt = new Date();
      }

      const updatedOrder = await tx.order.update({
        where: { id },
        data: updateData,
        include: { user: true, items: true },
      });

      this.logger.log(`Order ${id} status updated to ${status}`);
      return updatedOrder;
    });
  }

  async getOrdersByStatus(status: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where: { status: status as any },
        include: {
          user: true,
          items: true,
          city: true,
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.order.count({ where: { status: status as any } }),
    ]);

    return {
      data: orders,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrevious: page > 1,
      },
    };
  }
}