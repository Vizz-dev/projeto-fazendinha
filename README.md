# 🌾 Simulador de Fazenda JS

Um jogo interativo desenvolvido com JavaScript e Node.js que simula o ciclo de plantio, colheita e venda, com salvamento automático em arquivo de texto.

## 🚀 Como Rodar o Projeto

1. Certifique-se de ter o *Node.js* instalado.
2. Abra o terminal na pasta do projeto e instale o servidor:
   bash
   npm install express
   
3. Inicie o servidor:
   bash
   node servidor.js
   
4. Abra o navegador no endereço:
   - Jogo: http://localhost:3000
   - Apresentação: http://localhost:3000/apresentacao.html

## 🎮 Controles e Jogabilidade

- *Movimentação: Use as **Setas do Teclado* (Arrow Keys).
- *Interação: **Clique com o Mouse* nas áreas (Terra ou Mercado).
- *Ciclo de Jogo*:
  1. Clique na *Terra* para plantar (custo zero).
  2. Aguarde 15 segundos a evolução visual da planta.
  3. Clique para *Colher* quando estiver pronto.
  4. Vá até o *Mercado* e clique para vender e ganhar moedas.

## 🛠️ Tecnologias Utilizadas

- *Front-end*: HTML5, CSS3 (Geometria pura) e JavaScript (Game Loop).
- *Back-end*: Node.js e Express.
- *Persistência*: Módulo FS para salvamento de dados em arquivo save.txt.

## 📂 Estrutura de Pastas

- servidor.js: Código do servidor.
- save.txt: Arquivo onde o progresso é salvo.
- public/index.html: Arquivo principal do jogo.
- public/apresentacao.html: Página de apresentação acadêmica.
