/* eslint-disable @typescript-eslint/await-thenable */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { KafkaProducerService } from './kafka-producer.service';

@Controller('api')
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly kafkaProducerService: KafkaProducerService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('kafka/emit/:topic')
  emitEvent(@Param('topic') topic: string, @Body() data: any) {
    this.kafkaProducerService.emitEvent(topic, data);
    return {
      success: true,
      message: `Event emitted to topic: ${topic}`,
      data,
    };
  }

  @Post('kafka/send/:topic')
  async sendMessage(@Param('topic') topic: string, @Body() data: any) {
    try {
      const response = await this.kafkaProducerService.sendMessage(topic, data);
      return {
        success: true,
        message: `Message sent to topic: ${topic}`,
        response,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error sending message to topic: ${topic}`,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  @Get('kafka/test')
  testKafka() {
    this.kafkaProducerService.emitEvent('test-topic', {
      message: 'Hello from test endpoint',
      timestamp: new Date().toISOString(),
    });

    this.kafkaProducerService.emitEvent('user-created', {
      userId: '123',
      email: 'test@example.com',
      name: 'Test User',
    });

    return {
      success: true,
      message: 'Test events emitted. Check console for consumer logs.',
    };
  }
}
