import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { addresses: true },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(id: string, data: { firstName?: string; lastName?: string; phone?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async updatePassword(id: string, newPassword: string) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    return this.prisma.user.update({
      where: { id },
      data: { passwordHash: hashedPassword },
    });
  }

  async getAddress(userId: string) {
    return this.prisma.userAddress.findMany({
      where: { userId },
    });
  }

  async createAddress(userId: string, addressData: {
    street: string;
    alias?: string;
    reference?: string;
    cityId?: string;
    isDefault?: boolean;
  }) {
    if (addressData.isDefault) {
      await this.prisma.userAddress.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.userAddress.create({
      data: {
        userId,
        street: addressData.street,
        alias: addressData.alias || 'Dirección principal',
        reference: addressData.reference,
        cityId: addressData.cityId,
        isDefault: addressData.isDefault || false,
      },
    });
  }

  async updateAddress(userId: string, addressId: string, addressData: Partial<{
    street: string;
    alias: string;
    reference: string;
    isDefault: boolean;
  }>) {
    const current = await this.prisma.userAddress.findFirst({
      where: { id: addressId, userId },
    });
    
    if (!current) {
      throw new NotFoundException('Address not found');
    }

    if (addressData.isDefault && !current.isDefault) {
      await this.prisma.userAddress.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.userAddress.update({
      where: { id: addressId },
      data: {
        street: addressData.street,
        alias: addressData.alias,
        reference: addressData.reference,
        isDefault: addressData.isDefault,
      },
    });
  }

  async deleteAddress(addressId: string) {
    return this.prisma.userAddress.delete({
      where: { id: addressId },
    });
  }
}