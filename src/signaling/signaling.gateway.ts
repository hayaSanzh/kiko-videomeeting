import {
    WebSocketGateway,
    WebSocketServer,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io'

@WebSocketGateway( 3001, {
    cors: {
        origin: '*',
    },
})

export class SignalingGateway{
    @WebSocketServer() server: Server;

    async userJoined(id: string) {
        
    }
}