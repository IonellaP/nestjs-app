import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class PutPostDto {
  @ApiProperty({
    description: 'The updated title of the post',
    example: 'Updated Post Title',
    required: true
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'The updated content of the post',
    example: 'This is the updated content of the post',
    required: true
  })
  @IsString()
  content: string;
}