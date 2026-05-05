import { IsString, IsInt, IsUrl, Min } from 'class-validator';

export class CreatePetDto {
  @IsString()
  name: string;

  @IsString()
  breed: string;

  @IsInt()
  @Min(0)
  age: number;

  @IsUrl()
  imageUrl: string;
}
