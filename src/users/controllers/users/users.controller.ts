import { Controller, Get, Post, Body, Param, UsePipes } from '@nestjs/common';
import type { Request, Response } from 'express';
import { CreateUserDto } from 'src/users/dtos/CreateUser.dto';
import { ZodValidationPipe } from '@anatine/zod-nestjs';

@Controller('users')
export class UsersController {
  @Get()
  getUsers() {
    return { username: 'Anson', email: 'anson@anson.com' };
  }

  @Get('posts')
  getUsersPosts() {
    return [
      { id: 1, title: 'Post 1', content: 'Content of post 1' },
      { id: 2, title: 'Post 2', content: 'Content of post 2' },
    ];
  }

  @UsePipes(ZodValidationPipe)
  @Post('posts')
  createUser(@Body() userData: CreateUserDto) {
    console.log(userData);
    return {};
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    console.log('id');
    return { id };
  }
}
