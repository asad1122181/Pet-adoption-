import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubscribeDto } from './dto/subscribe.dto';

@Injectable()
export class NewsletterService {
  constructor(private prisma: PrismaService) {}

  async subscribe(subscribeDto: SubscribeDto) {
    const existing = await this.prisma.subscriber.findUnique({
      where: { email: subscribeDto.email },
    });

    if (existing) {
      throw new ConflictException('Email already subscribed');
    }

    return this.prisma.subscriber.create({
      data: subscribeDto,
    });
  }

  findAll() {
    return this.prisma.subscriber.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
