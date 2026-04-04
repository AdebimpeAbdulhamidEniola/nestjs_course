import { z } from 'zod';
import { createZodDto } from '@anatine/zod-nestjs';

export const CreateUserSchema = z.object({
  username: z.string().min(3).max(20),
  email: z.email(),
});

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
