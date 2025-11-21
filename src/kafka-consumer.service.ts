import { Injectable } from '@nestjs/common';

@Injectable()
export class KafkaConsumerService {
  handleTestEvent(data: unknown) {
    console.log('Received event on test-topic:', data);
    return data;
  }

  handleUserCreated(data: unknown) {
    console.log('User created event:', data);
    return data;
  }

  handleGetData(data: unknown) {
    console.log('Received message on get-data:', data);
    return { response: 'Data received', originalData: data };
  }
}
