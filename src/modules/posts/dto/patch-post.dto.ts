import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class PatchPostDto {
  @ApiProperty({
    description: 'The title of the post (optional)',
    example: 'Partially Updated Title',
    required: false
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: 'The content of the post (optional)',
    example: 'Partially updated content',
    required: false
  })
  @IsString()
  @IsOptional()
  content?: string;
}