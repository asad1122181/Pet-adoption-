import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PetsModule } from './pets/pets.module';
import { AdoptionModule } from './adoption/adoption.module';
import { ContactModule } from './contact/contact.module';
import { AuthModule } from './auth/auth.module';
import { OrdersModule } from './orders/orders.module';
import { BookingsModule } from './bookings/bookings.module';
import { NewsletterModule } from './newsletter/newsletter.module';

@Module({
  imports: [PrismaModule, PetsModule, AdoptionModule, ContactModule, AuthModule, OrdersModule, BookingsModule, NewsletterModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
