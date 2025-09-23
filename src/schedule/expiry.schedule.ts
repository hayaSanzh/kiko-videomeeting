import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { RoomEntity } from "src/calls/entity/room.entity";
import { Repository } from "typeorm";

@Injectable()
export class ExpireService {
    constructor(
        @InjectRepository(RoomEntity)
        private roomRepository: Repository<RoomEntity>,
    ) {}
    async SessionExpired(roomId: string) {
        await this.roomRepository.delete(roomId);
    }
}