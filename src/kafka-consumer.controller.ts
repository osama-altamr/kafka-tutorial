import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { KafkaConsumerService } from './kafka-consumer.service';

@Controller()
export class KafkaConsumerController {
  constructor(private readonly kafkaConsumerService: KafkaConsumerService) {}

  @EventPattern('test-topic')
  handleTestEvent(@Payload() data: unknown) {
    return this.kafkaConsumerService.handleTestEvent(data);
  }

  @EventPattern('user-created')
  handleUserCreated(@Payload() data: unknown) {
    return this.kafkaConsumerService.handleUserCreated(data);
  }

  @MessagePattern('get-data')
  handleGetData(@Payload() data: unknown) {
    return this.kafkaConsumerService.handleGetData(data);
  }
}
