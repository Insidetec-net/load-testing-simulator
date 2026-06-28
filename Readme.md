🚀 Distributed Load Testing Simulator (Behavior-Driven)
Um sistema avançado de testes de carga e stress para aplicações web, utilizando uma arquitetura baseada em agentes distribuídos. Ao contrário de ferramentas convencionais que disparam requisições lineares, este sistema simula o comportamento de utilizadores reais através de Máquinas de Estados Finitos (FSM) e cadeias de probabilidade (Markov Chains).

💡 O Conceito
Este projeto resolve o problema da falta de realismo em testes de performance. Cada "utilizador" é um Agent autónomo que decide o seu próximo passo (Navegar, Pesquisar, Adicionar ao Carrinho, Finalizar Compra) com base em probabilidades configuradas, simulando fluxos de utilizadores reais num cenário de e-commerce.

🛠️ Stack Tecnológica
Node.js & TypeScript: Para tipagem forte e performance.

BullMQ & Redis: Orquestração de filas distribuídas e processamento de jobs.

Architecture: Worker-based pattern para escalabilidade horizontal.

Probabilistic Modeling: Markov Chains implementados em ShopperAgent para simular o comportamento de navegação.

📂 Estrutura do Código
ShopperAgent.ts: Contém o "cérebro" do utilizador. Define os estados da sessão e a lógica probabilística de transição.

shopperWorker.ts: O executor. Consome as tarefas da fila, processa as ações e agenda o próximo passo do utilizador com latência ("think time").

redis.ts: Configuração centralizada da infraestrutura de filas com ioredis.

⚙️ Funcionalidades Principais
Simulação de Pensamento (Think Time): Delay dinâmico entre ações para imitar a navegação humana.

Escalabilidade Distribuída: Capacidade de escalar workers em diferentes máquinas/processos, tudo coordenado pelo Redis.

Tratamento de Erros: Configuração de attempts e backoff exponencial para evitar ataques não intencionais ao servidor alvo.

🚀 Como Correr
Pré-requisitos:

Ter um servidor Redis (ou Upstash) configurado.

Node.js instalado.

Instalação:

Bash
npm install
Execução:

Rodar o Worker (Processador de carga):

Bash
npm run worker
Rodar a Simulação (Orquestrador):
(Cria o teu script de orquestração e roda com ts-node)

🎓 Aprendizados Técnicos
Este projeto permitiu aprofundar competências em:

Gestão de Estados Distribuídos: Manter o contexto de sessões de utilizadores em sistemas assíncronos.

Engenharia de Performance: Criação de sistemas que não apenas "testam", mas analisam o comportamento sob pressão.

BullMQ Orchestration: Domínio sobre ciclos de vida de tarefas, retry policies e limitação de taxa (rate limiting).