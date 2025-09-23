import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class RoomEntity {
    @PrimaryGeneratedColumn('uuid')
    id: number

    @Column()
    createdAt: string

    @Column()
    expiresAt: string
}

@Entity()
export class CreateRoomResponseEntity {
    @Column()
    roomId: string

    @Column()
    url: string

    @Column()
    expiresAt: string
}

@Entity()
export class RoomExpiredEntity {
    @Column()
    id: number

    @Column()
    roomId: string

    @Column()
    createdAt: string

    @Column()
    expiresAt: string
}