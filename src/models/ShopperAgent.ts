// src/models/ShopperAgent.ts

export type State = 'HOME' | 'SEARCH' | 'PRODUCT' | 'CART' | 'CHECKOUT' | 'EXIT';

export class ShopperAgent {
    public userId: string;
    public currentState: State;

    constructor(userId: string) {
        this.userId = userId;
        this.currentState = 'HOME';
    }

    // A lógica de transição (Markov Chain simplificado)
    // Define a probabilidade de um usuário seguir para a próxima ação
    public getNextState(): State {
        const roll = Math.random();

        switch (this.currentState) {
            case 'HOME':
                return roll < 0.7 ? 'SEARCH' : 'PRODUCT';
            case 'SEARCH':
                return roll < 0.8 ? 'PRODUCT' : 'EXIT';
            case 'PRODUCT':
                return roll < 0.5 ? 'CART' : 'SEARCH';
            case 'CART':
                return roll < 0.9 ? 'CHECKOUT' : 'HOME';
            case 'CHECKOUT':
                return 'EXIT';
            default:
                return 'EXIT';
        }
    }

    // Define o que o robô "faz" em cada estado
    // Aqui é onde faremos as chamadas HTTP (axios/fetch) no futuro
    public async performAction(): Promise<string> {
        switch (this.currentState) {
            case 'HOME': return `🏠 Acessando a Home Page`;
            case 'SEARCH': return `🔍 Pesquisando produtos`;
            case 'PRODUCT': return `📦 Visualizando detalhes do produto`;
            case 'CART': return `🛒 Adicionando ao carrinho`;
            case 'CHECKOUT': return `💳 Finalizando compra`;
            case 'EXIT': return `🚪 Saindo do site`;
            default: return `🤔 Estado desconhecido`;
        }
    }

    // Avança o estado do usuário
    public transition(): void {
        this.currentState = this.getNextState();
    }
}