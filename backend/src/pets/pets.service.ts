import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePetDto } from './dto/create-pet.dto';

@Injectable()
export class PetsService {
  constructor(private prisma: PrismaService) {}

  create(createPetDto: CreatePetDto) {
    return this.prisma.pet.create({
      data: createPetDto,
    });
  }

  findAll() {
    return this.prisma.pet.findMany();
  }

  findOne(id: string) {
    return this.prisma.pet.findUnique({
      where: { id },
    });
  }
}
