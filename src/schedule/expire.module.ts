import { Module } from "@nestjs/common";
import { ExpireService } from "./expiry.schedule";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RoomEntity } from "src/calls/entity/room.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([RoomEntity]),
    ],
    controllers: [],
    providers: [ExpireService],
})

export class ExpireModule {}