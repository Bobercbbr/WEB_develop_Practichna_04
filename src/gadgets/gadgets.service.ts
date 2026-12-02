import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Gadget } from './gadget.entity';
import { CreateGadgetDto, UpdateGadgetDto } from './dto';

@Injectable()
export class GadgetsService {
  private items: Gadget[] = [
    {
      id: '1',
      title: 'Ноутбук Pro 16',
      price: 45000,
      warrantyMonths: 24,
      cpu: 'M3 Max',
      ramGb: 36,
    },
    {
      id: '2',
      title: 'Смартфон Galaxy S24',
      price: 28900,
      warrantyMonths: 12,
      cpu: 'Snapdragon 8 Gen 3',
      ramGb: 12,
    },
    {
      id: '3',
      title: 'Планшет Air 11',
      price: 21500,
      warrantyMonths: 18,
      cpu: 'M2',
      ramGb: 8,
    },
  ];

  findAll(search?: string, limit?: string): Gadget[] {
    let result = this.items;

    if (search) {
      const query = search.toLowerCase();
      result = result.filter((item) =>
        item.title.toLowerCase().includes(query),
      );
    }

    if (limit !== undefined) {
      const parsedLimit = Number(limit);

      if (Number.isInteger(parsedLimit) && parsedLimit > 0) {
        result = result.slice(0, parsedLimit);
      }
    }

    return result;
  }

  findOne(id: string): Gadget {
    const item = this.items.find((gadget) => gadget.id === id);

    if (!item) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }

    return item;
  }

  create(dto: CreateGadgetDto): Gadget {
    const item: Gadget = {
      id: randomUUID(),
      title: dto.title,
      price: dto.price,
      warrantyMonths: dto.warrantyMonths,
      cpu: dto.cpu,
      ramGb: dto.ramGb,
    };

    this.items.push(item);

    return item;
  }

  update(id: string, dto: UpdateGadgetDto): Gadget {
    const item = this.findOne(id);

    const updated: Gadget = {
      ...item,
      ...(dto.title !== undefined && { title: dto.title }),
      ...(dto.price !== undefined && { price: dto.price }),
      ...(dto.warrantyMonths !== undefined && {
        warrantyMonths: dto.warrantyMonths,
      }),
      ...(dto.cpu !== undefined && { cpu: dto.cpu }),
      ...(dto.ramGb !== undefined && { ramGb: dto.ramGb }),
    };

    this.items = this.items.map((gadget) =>
      gadget.id === id ? updated : gadget,
    );

    return updated;
  }

  remove(id: string): void {
    const item = this.findOne(id);

    this.items = this.items.filter((gadget) => gadget.id !== item.id);
  }
}
