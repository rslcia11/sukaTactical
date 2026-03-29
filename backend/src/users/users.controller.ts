import { Controller, Get, Put, Body, UseGuards, Request, Param, Delete, Post, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user profile' })
  async getProfile(@Request() req) {
    return this.usersService.findById(req.user.id);
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user profile' })
  async updateProfile(@Request() req, @Body() data: { firstName?: string; lastName?: string; phone?: string }) {
    return this.usersService.update(req.user.id, data);
  }

  @Get('addresses')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user addresses' })
  async getAddresses(@Request() req) {
    return this.usersService.getAddress(req.user.id);
  }

  @Post('addresses')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add user address' })
  async createAddress(@Request() req, @Body() addressData: {
    street: string;
    alias?: string;
    reference?: string;
    cityId?: string;
    isDefault?: boolean;
  }) {
    return this.usersService.createAddress(req.user.id, addressData);
  }

  @Put('addresses/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user address' })
  async updateAddress(
    @Request() req,
    @Param('id', ParseUUIDPipe) addressId: string,
    @Body() addressData: {
      street?: string;
      alias?: string;
      reference?: string;
      isDefault?: boolean;
    },
  ) {
    return this.usersService.updateAddress(req.user.id, addressId, addressData);
  }

  @Delete('addresses/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete user address' })
  async deleteAddress(@Param('id', ParseUUIDPipe) addressId: string) {
    return this.usersService.deleteAddress(addressId);
  }
}