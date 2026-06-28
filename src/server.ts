import 'dotenv/config';

// Inicia o worker em background (consome jobs da fila)
import './workers/shopperWorker';

// Inicia o orquestrador (produz jobs na fila)
import('./orchestrator');

console.log('🏪 Simulador de carga iniciado.');