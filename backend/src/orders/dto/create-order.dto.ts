export class CreateOrderDto {
  serviceType: string;
  itemName: string;
  userName: string;
  email: string;
  paymentMethod?: string;
}
