import { Worker } from 'bullmq';
import { redisConnection } from '../config/redis';
import { ShopperAgent } from '../models/ShopperAgent';
import { addStepToSimulation } from '../queues/simulationQueue';

const worker = new Worker('simulation-tasks', async (job) => {
    const { userId, currentState } = job.data;
    
    const agent = new ShopperAgent(userId);
    agent.currentState = currentState;

    console.log(`[User ${userId}] Executando: ${await agent.performAction()}`);

    agent.transition();

    if (agent.currentState !== 'EXIT') {
        const thinkTime = 1000 + Math.random() * 2000;
        await addStepToSimulation(userId, agent.currentState, thinkTime);
    } else {
        console.log(`[User ${userId}] Sessão encerrada.`);
    }
}, { 
    connection: redisConnection,
    // Configurações de limpeza do worker ficam aqui dentro:
    limiter: { max: 1000, duration: 5000 } 
});

console.log('🚀 Worker de simulação rodando...');