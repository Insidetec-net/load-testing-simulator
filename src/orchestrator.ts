// src/orchestrator.ts
import { addStepToSimulation } from './queues/simulationQueue';

const TOTAL_USERS = 5; // Vamos começar com 5 "robôs" para testar

const startSimulation = async () => {
    console.log(`Iniciando carga com ${TOTAL_USERS} usuários...`);
    
    for (let i = 0; i < TOTAL_USERS; i++) {
        await addStepToSimulation(`user_${i}`, 'HOME', 0);
    }
};

startSimulation();