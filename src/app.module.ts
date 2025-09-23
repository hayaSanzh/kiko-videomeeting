import { Module } from '@nestjs/common';
import { RedisModule } from './redis/redis.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CallsModule } from './calls/calls.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomEntity } from './calls/entity/room.entity';
import { ScheduleModule } from '@nestjs/schedule';
import { ExpireService } from './schedule/expiry.schedule';
import { ExpireModule } from './schedule/expire.module';
import { SignalingModule } from './signaling/signaling.module';



@Module({
  imports: [
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      envFilePath: './src/.env'
    }), 
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: Number(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USERNAME,
      password: String(process.env.DATABASE_PASSWORD),
      database: process.env.DATABASE_NAME,
      synchronize: true,  
      entities: [RoomEntity]
    }),
    RedisModule,
    CallsModule,
    ExpireModule,
    SignalingModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
