// src/test-behavior.ts
import { ShopperAgent } from './models/ShopperAgent';

const user = new ShopperAgent('user_123');

console.log('--- Iniciando Simulação ---');

while (user.currentState !== 'EXIT') {
    const action = user.performAction();
    console.log(action);
    user.transition();
}

console.log('--- Simulação Encerrada ---');