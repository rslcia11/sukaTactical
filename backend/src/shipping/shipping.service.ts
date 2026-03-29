import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ShippingService {
  constructor(private prisma: PrismaService) {}

  async getZones() {
    return this.prisma.shippingZone.findMany({
      where: { isActive: true },
      include: { 
        rates: { 
          where: { isActive: true },
          include: { city: true },
        }, 
      },
      orderBy: { name: 'asc' },
    });
  }

  async calculateShipping(cityId: string, deliveryType: 'PICKUP_IN_STORE' | 'SHIPPING_WITHIN_CITY' | 'SHIPPING_OUTSIDE_CITY') {
    const rate = await this.prisma.shippingRate.findFirst({
      where: {
        cityId,
        deliveryType,
        isActive: true,
      },
      include: { shippingZone: true },
    });

    if (!rate) {
      return { cost: 0, message: 'Consultar costos de envío' };
    }

    return {
      cost: Number(rate.price),
      zone: rate.shippingZone.name,
      estimatedDays: rate.estimatedDays,
    };
  }

  async createZone(data: {
    name: string;
    description?: string;
  }) {
    return this.prisma.shippingZone.create({
      data: {
        name: data.name,
        description: data.description,
        isActive: true,
      },
    });
  }

  async addRate(zoneId: string, data: {
    cityId: string;
    deliveryType: 'PICKUP_IN_STORE' | 'SHIPPING_WITHIN_CITY' | 'SHIPPING_OUTSIDE_CITY';
    price: number;
    estimatedDays?: number;
  }) {
    return this.prisma.shippingRate.create({
      data: {
        shippingZoneId: zoneId,
        cityId: data.cityId,
        deliveryType: data.deliveryType,
        price: data.price,
        estimatedDays: data.estimatedDays,
        isActive: true,
      },
    });
  }
}