
import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  calculate(
    @Query('weight') weight: string,
    @Query('zone') zone: string,
  ) {
    const num = Number(weight);

    if (!weight || !Number.isFinite(num) || num <= 0) {
      throw new BadRequestException('Invalid weight');
    }
    //แปลงน้ำหนักจากข้อความให้เป็นตัวเลข
    return this.shippingService.calculate(num, zone);
  }
}
