import { Controller, Get, Post, Body, UseGuards, Param, Query, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ShippingService } from './shipping.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Shipping')
@Controller('shipping')
export class ShippingController {
  constructor(private shippingService: ShippingService) {}

  @Get('zones')
  @ApiOperation({ summary: 'Get shipping zones (public)' })
  async getZones() {
    return this.shippingService.getZones();
  }

  @Get('calculate')
  @ApiOperation({ summary: 'Calculate shipping cost (public)' })
  @ApiQuery({ name: 'cityId', required: true })
  @ApiQuery({ name: 'deliveryType', required: true })
  async calculateShipping(
    @Query('cityId') cityId: string, 
    @Query('deliveryType') deliveryType: 'PICKUP_IN_STORE' | 'SHIPPING_WITHIN_CITY' | 'SHIPPING_OUTSIDE_CITY',
  ) {
    return this.shippingService.calculateShipping(cityId, deliveryType);
  }

  @Post('zones')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create shipping zone (admin only)' })
  async createZone(@Body() data: { name: string; description?: string }) {
    return this.shippingService.createZone(data);
  }

  @Post('zones/:id/rates')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add shipping rate (admin only)' })
  async addRate(
    @Param('id', ParseUUIDPipe) zoneId: string,
    @Body() data: {
      cityId: string;
      deliveryType: 'PICKUP_IN_STORE' | 'SHIPPING_WITHIN_CITY' | 'SHIPPING_OUTSIDE_CITY';
      price: number;
      estimatedDays?: number;
    },
  ) {
    return this.shippingService.addRate(zoneId, data);
  }
}