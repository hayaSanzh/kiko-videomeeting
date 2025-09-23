import { Controller, Get, Param, Post } from '@nestjs/common';
import { CallsService } from './calls.service';
import { ExpireService } from 'src/schedule/expiry.schedule';
import { SignalingGateway } from 'src/signaling/signaling.gateway';


@Controller('calls')
export class CallsController {
  constructor(
    private readonly calls: CallsService,
    private readonly sessionExpire: ExpireService,
    private readonly signaling: SignalingGateway
  ) {}

  @Get('/:id')
  async joinRoom(
    @Param('id') id: string
  ) {
    return this.calls.getCall(id)
  }

  @Post('create')
  async create() {
    const { roomId, url, expiresAt } = await this.calls.createCall();
    setTimeout(() => {
      this.sessionExpire.SessionExpired(roomId)
    }, 1500000)
    return { url, expiresAt };
  }
}
