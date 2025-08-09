import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;
  private logger = new Logger('ChatGateway');

  constructor() {}
  afterInit() {
    this.logger.log('Initialized');
  }

  handleConnection(@ConnectedSocket() client: Socket) {
    const { sockets } = this.server.sockets;
    this.logger.log('Client connected:', client.id);
    this.logger.log(`Total connected clients: ${sockets.size}`);
  }

  handleDisconnect(@ConnectedSocket() client: Socket) {
    console.log('Client disconnected:', client.id);
  }

  @SubscribeMessage('events')
  handleMessage(@MessageBody() data: { name: string }) {
    this.logger.debug(`Payload: ${data.name}`);
    return {
      data,
    };
  }
}
