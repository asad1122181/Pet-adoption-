import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdoptionDto } from './dto/create-adoption.dto';

@Injectable()
export class AdoptionService {
  constructor(private prisma: PrismaService) {}

  create(createAdoptionDto: CreateAdoptionDto) {
    return this.prisma.adoptionRequest.create({
      data: createAdoptionDto,
    });
  }

  findAll() {
    return this.prisma.adoptionRequest.findMany({
      include: { pet: true },
    });
  }

  findOne(id: string) {
    return this.prisma.adoptionRequest.findUnique({
      where: { id },
      include: { pet: true },
    });
  }
}
