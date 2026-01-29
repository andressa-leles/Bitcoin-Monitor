# 🪙 Bitcoin Price Monitor

Este projeto é um monitor de câmbio em tempo real que consome dados da **API pública do Blockchain.info**. Ele exibe o valor de compra do Bitcoin em **Reais (BRL)**, atualizando-se automaticamente para refletir as oscilações do mercado sem a necessidade de recarregar a página.

## 🎯 Objetivo do Projeto
Desenvolvido como parte dos meus estudos sobre **JavaScript Assíncrono**, o foco foi dominar o ciclo de vida de uma requisição API, desde a chamada inicial até a renderização dinâmica no DOM.

## 🚀 Funcionalidades
* **Consumo Assíncrono:** Utilização de `fetch API` para buscar dados em tempo real.
* **Atualização Automática:** Implementação de `setInterval` para renovar os dados a cada 30 segundos.
* **Formatação Monetária:** Uso do método `toLocaleString` para garantir a exibição correta da moeda brasileira (R$).
* **Feedback Visual:** O sistema indica ao usuário quando uma nova requisição está sendo processada através do console.

## 🧠 Aprendizados Técnicos
Durante o desenvolvimento, consolidei conceitos fundamentais para um desenvolvedor **Front-end**:
1. **Manipulação de DOM:** Como selecionar e alterar elementos HTML dinamicamente com base em dados externos.
2. **Promises e JSON:** Entendimento de como tratar promessas e navegar em objetos JSON complexos.
3. **Escopo e Tempo:** Gerenciamento de funções temporizadas (`setInterval`) fora do escopo da função de busca para evitar loops infinitos.

## 🛠️ Como executar
1. Clone este repositório.
2. Abra o arquivo `index.html` em seu navegador.
3. *Recomendado:* Use a extensão **Live Server** no VS Code para uma melhor experiência.

4. <center>
  
# 📸 Visualização do Projeto
  
<img width="1920" height="1032" alt="image" src="https://github.com/user-attachments/assets/23030b8e-3346-41c1-b445-428153af9cd7" />

  
*Interface do monitor de Bitcoin exibindo o valor em tempo real e log de atualizações.*
  
</center>

---
