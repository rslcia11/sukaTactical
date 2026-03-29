import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: {
    categoryId?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    page?: number;
    limit?: number;
  }) {
    const where: any = { isActive: true };

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query.minPrice || query.maxPrice) {
      where.salePrice = {};
      if (query.minPrice) where.salePrice.gte = query.minPrice;
      if (query.maxPrice) where.salePrice.lte = query.maxPrice;
    }

    const page = query.page || 1;
    const limit = query.limit || 20;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: {
          category: true,
          images: true,
          variants: true,
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        images: true,
        variants: true,
      },
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async create(data: {
    name: string;
    description?: string;
    salePrice: number;
    costPrice?: number;
    categoryId: string;
    isFeatured?: boolean;
  }) {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return this.prisma.product.create({
      data: {
        name: data.name,
        slug: `${slug}-${Date.now()}`,
        description: data.description,
        salePrice: data.salePrice,
        costPrice: data.costPrice || data.salePrice * 0.7,
        categoryId: data.categoryId,
        isFeatured: data.isFeatured || false,
      },
    });
  }

  async update(id: string, data: Partial<{
    name: string;
    description: string;
    salePrice: number;
    costPrice: number;
    categoryId: string;
    isActive: boolean;
    isFeatured: boolean;
  }>) {
    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async createVariant(productId: string, data: {
    size?: string;
    color?: string;
    colorHex?: string;
    stockQty?: number;
  }) {
    return this.prisma.productVariant.create({
      data: {
        productId,
        sku: `VAR-${Date.now()}`,
        size: data.size,
        color: data.color,
        colorHex: data.colorHex,
        stockQty: data.stockQty || 0,
      },
    });
  }

  async updateVariantStock(variantId: string, quantity: number) {
    return this.prisma.productVariant.update({
      where: { id: variantId },
      data: { stockQty: { increment: quantity } },
    });
  }

  async createImage(productId: string, url: string, altText?: string, sortOrder = 0) {
    return this.prisma.productImage.create({
      data: {
        productId,
        url,
        altText,
        sortOrder,
        isPrimary: false,
      },
    });
  }

  async setPrimaryImage(imageId: string, productId: string) {
    await this.prisma.productImage.updateMany({
      where: { productId, isPrimary: true },
      data: { isPrimary: false },
    });
    return this.prisma.productImage.update({
      where: { id: imageId },
      data: { isPrimary: true },
    });
  }
}