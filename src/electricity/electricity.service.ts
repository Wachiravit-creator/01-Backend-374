
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  calculate(units: number, type: string) {
    //ตรวจสอบจำนวนหน่วยไฟ
    if (!Number.isInteger(units) || units < 0) {
      throw new BadRequestException('Invalid units');
    }
    //ตรวจสอบประเภทผู้ใช้
    if (!['residential', 'business'].includes(type)) {
      throw new BadRequestException('Invalid type');
    }
    //คำนวณค่าไฟ
    let energyCharge = 0;

    if (units <= 150) {
      energyCharge = units * 3;
    } else {
      energyCharge = 150 * 3 + (units - 150) * 4;
    }
    //คำนวณค่าบริการ
    let serviceCharge = 0;

    if (type === 'residential') {
      serviceCharge = 40;
    } else if (type === 'business') {
      serviceCharge = 90;
    }

    const total = energyCharge + serviceCharge;

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}
