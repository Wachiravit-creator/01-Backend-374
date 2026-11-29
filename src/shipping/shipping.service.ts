
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ShippingService {
  calculate(weight: number, zone: string) {
    //ตรวจสอบน้ำหนัก
    if (weight <= 0) {
      throw new BadRequestException('Weight must be greater than 0');
    }

    //ตรวจสอบพื้นที่
    if (!['bangkok', 'north', 'south'].includes(zone)) {
      throw new BadRequestException('Invalid zone');
    }
    //คำนวณน้ำหนักส่วนเกิน
    const excessKg = Math.ceil(Math.max(0, weight - 1));
    //คำนวณค่าจัดส่งพื้นฐาน
    const baseFee = 50 + excessKg * 18;
    //คำนวณค่าพื้นที่
    let zoneFee = 0;

    if (zone === 'north') {
      zoneFee = 10;
    } else if (zone === 'south') {
      zoneFee = 25;
    }
    
    const total = baseFee + zoneFee;

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}
