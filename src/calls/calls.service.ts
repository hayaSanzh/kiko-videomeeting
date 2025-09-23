import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as dayjs from 'dayjs';
import { RedisService } from 'src/redis/redis.service';
import { CreateRoomResponseEntity, RoomEntity } from 'src/calls/entity/room.entity';
import { Repository } from 'typeorm';
import { error } from 'console';

@Injectable()
export class CallsService {
  constructor(
    @InjectRepository(RoomEntity)
    private roomRepository: Repository<RoomEntity>,
    private readonly redis: RedisService
  ) {}

  async createCall(): Promise<CreateRoomResponseEntity> {
    const ttlSec = 25 * 60;
    const now = dayjs();
    const expiresAt = now.add(ttlSec, 'second').toISOString();

    const room: RoomEntity = new RoomEntity();
    room.createdAt = now.toISOString();
    room.expiresAt = expiresAt;

    // Saving to cache and db
    const dbRes = await this.roomRepository.save(room)

    const key = String(dbRes.id);
    await this.redis.set(key, JSON.stringify({ createdAt: now.toISOString(), expiresAt }), ttlSec);

    const url = `${process.env.PUBLIC_APP_URL}/call/${key}`;
    return { roomId: key, url, expiresAt };
  }

  async getCall(id: string) {
    const room = await this.redis.get(id);
    if(!room) {
      throw new NotFoundException(`Room with id: ${id} was not found`)
    }
  }
}
