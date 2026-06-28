import { ConnectionOptions } from 'bullmq';
import 'dotenv/config';

export const redisConnection: ConnectionOptions = {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
    maxRetriesPerRequest: null, // obrigatório para BullMQ
};