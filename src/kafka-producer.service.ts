/* eslint-disable prettier/prettier */
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class KafkaProducerService implements OnModuleInit {
  constructor(
    @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    const requestTopics = ['test-topic', 'user-created', 'get-data'];
    requestTopics.forEach((topic) => {
      this.kafkaClient.subscribeToResponseOf(topic);
    });
    await this.kafkaClient.connect();
  }

  emitEvent(topic: string, data: any) {
    return this.kafkaClient.emit(topic, data);
  }

  async sendMessage(topic: string, data: any): Promise<any> {
    return await this.kafkaClient.send(topic, data).toPromise();
  }

  async onModuleDestroy() {
    await this.kafkaClient.close();
  }
}
