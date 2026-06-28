import { Queue } from 'bullmq';
import { redisConnection } from '../config/redis';

export const simulationQueue = new Queue('simulation-tasks', {
    connection: redisConnection,
});

export const addStepToSimulation = async (userId: string, currentState: string, delay: number = 1000) => {
    await simulationQueue.add(
        'process-step',
        { userId, currentState },
        { 
            delay,
            attempts: 3, 
            backoff: { type: 'exponential', delay: 5000 } 
        }
    );
};