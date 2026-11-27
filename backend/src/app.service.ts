import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { name: string; version: string; status: string; docs: string; health: string } {
    return {
      name: 'Engida Backend API',
      version: '1.0.0',
      status: 'online',
      docs: '/api/docs',
      health: '/health',
    };
  }
}
