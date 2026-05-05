import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(private prisma: PrismaService) {}

  create(createContactDto: CreateContactDto) {
    return this.prisma.contactMessage.create({
      data: createContactDto,
    });
  }

  findAll() {
    return this.prisma.contactMessage.findMany();
  }

  findOne(id: string) {
    return this.prisma.contactMessage.findUnique({
      where: { id },
    });
  }
}
