import { Module } from "@nestjs/common";
import { SignalingGateway } from "./signaling.gateway";

@Module({
    imports: [],
    controllers: [],
    providers: [SignalingGateway]
})

export class SignalingModule {}