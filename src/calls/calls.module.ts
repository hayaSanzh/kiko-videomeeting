import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RoomEntity } from "src/calls/entity/room.entity";
import { CallsController } from "./calls.controller";
import { CallsService } from "./calls.service";
import { RedisModule } from "src/redis/redis.module";
import { ExpireModule } from "src/schedule/expire.module";
import { ExpireService } from "src/schedule/expiry.schedule";
import { SignalingModule } from "src/signaling/signaling.module";
import { SignalingGateway } from "src/signaling/signaling.gateway";

@Module({
    imports: [
        TypeOrmModule.forFeature([RoomEntity]),
        RedisModule,
        ExpireModule,
        SignalingModule
    ],
    controllers: [CallsController],
    providers: [CallsService, ExpireService, SignalingGateway]
})

export class CallsModule {}