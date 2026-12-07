<div align="center">

# 🎮 QA Projeto Final

**Automação de testes E2E com Cypress, no contexto de uma loja de PC gamer**

![Cypress](https://img.shields.io/badge/Cypress-16.2.0-17202C?logo=cypress&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Testes](https://img.shields.io/badge/cen%C3%A1rios-13-success)

</div>

---

## 📌 Sobre o projeto

Este projeto automatiza fluxos de uma operação de e-commerce, escritos como se fossem de uma **loja de PC gamer**, cobrindo caminhos de sucesso e também de erro:

- o **cliente** faz login, escolhe um acessório, remove itens e conclui a compra;
- a **equipe** acessa o painel interno e gerencia usuários;
- o **marketing** oferece brindes (merchandising) e confere o carrinho.

Para executar os testes sem depender de um sistema próprio, foram usados três **sites públicos de demonstração**, criados justamente para treinar automação. A loja gamer é o contexto dos cenários; o conteúdo exibido nas telas (mochila, camiseta etc.) é o dos próprios sites.

| Papel na loja | Sistema utilizado | Endereço |
|---------------|-------------------|----------|
| Vitrine e compra | Sauce Demo | https://www.saucedemo.com/ |
| Painel administrativo | OrangeHRM (demo) | https://opensource-demo.orangehrmlive.com/ |
| Merchandising | Automation Exercise | https://automationexercise.com/ |

---

## 🧭 Regras de negócio

<details open>
<summary><b>🛒 Compra do cliente</b> (Sauce Demo)</summary>

- Somente usuários cadastrados e ativos acessam a loja; senha incorreta e usuário bloqueado são recusados com mensagem de erro.
- O catálogo exibe todos os produtos cadastrados.
- O contador do carrinho reflete a quantidade de itens; ao remover o último item, o contador some.
- O pedido só avança após informar nome, sobrenome e CEP.
- O resumo exibe o total antes da finalização.
- Ao concluir, a loja confirma com **"Thank you for your order!"**.

</details>

<details open>
<summary><b>🛠️ Painel administrativo</b> (OrangeHRM)</summary>

- Login com credenciais inválidas é recusado com a mensagem **"Invalid credentials"**.
- Usuário e senha são obrigatórios: campos vazios exibem **"Required"**.
- Login válido leva ao Dashboard, e o menu **Admin** abre a gestão de usuários.
- O filtro por nome de usuário devolve os registros correspondentes; quando não há correspondência, o sistema informa **"No Records Found"**.

</details>

<details open>
<summary><b>🎁 Merchandising</b> (Automation Exercise)</summary>

- A busca retorna produtos que contenham o termo pesquisado e não lista nada quando não há resultado.
- O item adicionado aparece no carrinho com o nome correto e quantidade **1**.
- Ao remover o item, o carrinho informa **"Cart is empty!"**.

</details>

---

## ✅ Casos de teste

| ID | Sistema | Cenário | Tipo | Arquivo |
|----|---------|---------|------|---------|
| **CT-01** | Sauce Demo | Comprar a mochila para notebook gamer e finalizar o pedido | Sucesso | `saucedemoFluxo.cy.js` |
| **CT-02** | Sauce Demo | Login com senha incorreta | Erro | `saucedemoFluxo.cy.js` |
| **CT-03** | Sauce Demo | Login de usuário bloqueado | Erro | `saucedemoFluxo.cy.js` |
| **CT-04** | Sauce Demo | Checkout sem preencher os dados de entrega | Erro | `saucedemoFluxo.cy.js` |
| **CT-05** | Sauce Demo | Remover item do carrinho | Sucesso | `saucedemoFluxo.cy.js` |
| **CT-06** | Sauce Demo | Catálogo exibe todos os produtos | Sucesso | `saucedemoFluxo.cy.js` |
| **CT-07** | OrangeHRM | Filtrar usuário existente na área Admin | Sucesso | `orangeRH.cy.js` |
| **CT-08** | OrangeHRM | Login com credenciais inválidas | Erro | `orangeRH.cy.js` |
| **CT-09** | OrangeHRM | Login com campos vazios | Erro | `orangeRH.cy.js` |
| **CT-10** | OrangeHRM | Filtrar usuário que não existe | Erro | `orangeRH.cy.js` |
| **CT-11** | Automation Exercise | Buscar brinde, adicionar ao carrinho e validar | Sucesso | `automationExercise.cy.js` |
| **CT-12** | Automation Exercise | Busca sem resultado | Erro | `automationExercise.cy.js` |
| **CT-13** | Automation Exercise | Remover o brinde do carrinho | Sucesso | `automationExercise.cy.js` |

<details>
<summary>Ver o passo a passo dos fluxos principais</summary>

**CT-01: Compra completa**
1. Login com o usuário válido
2. Adicionar a mochila ao carrinho e validar o contador
3. Abrir o carrinho e iniciar o checkout
4. Preencher nome, sobrenome e CEP
5. Conferir o resumo e finalizar
6. Validar a mensagem de confirmação

**CT-07: Gestão de usuários**
1. Login com o administrador e validar o Dashboard
2. Acessar o menu **Admin**
3. Pesquisar o usuário no filtro
4. Validar o resultado na tabela

**CT-11: Busca e carrinho**
1. Acessar Produtos e pesquisar **Blue Top**
2. Adicionar o primeiro resultado ao carrinho
3. Abrir o carrinho pelo modal
4. Validar produto e quantidade na tabela

</details>

---

## 🧱 Padrões adotados

| Padrão | Como foi aplicado |
|--------|-------------------|
| Estrutura de testes | Apenas `describe` e `it`, sem Cucumber |
| Esperas | Nenhum `cy.wait()` com tempo fixo; o Cypress aguarda os elementos automaticamente |
| Comandos customizados | `loginSauce`, `loginOrange` e `buscarProduto` em `cypress/support/commands.js`, evitando repetição de passos |
| Massa de dados | Usuários, senhas e dados do cliente em `cypress/fixtures/dadosLoja.json`, fora do código dos testes |
| Cenários | Caminhos de sucesso e de erro (login inválido, campos obrigatórios, busca sem resultado) |
| Seletores | Atributos estáveis (`data-test`, `name`, `id`) sempre que o site oferece |
| Organização | Um arquivo por sistema, com `beforeEach` para o passo comum |

### Exceções do próprio site

OrangeHRM e Automation Exercise disparam erros de JavaScript internos e exibem anúncios que geram exceções. Por padrão o Cypress interrompe o teste ao detectá-los, mesmo sem relação com o código de teste. Para evitar falsos negativos, o arquivo de suporte contém:

```js
Cypress.on('uncaught:exception', () => false);
```

As validações (`should`) continuam valendo: se um elemento esperado não aparecer, o teste falha normalmente.

---

## 🚀 Como rodar

**Requisitos:** Node.js (LTS), npm, Git e conexão com a internet.

```bash
# 1. Clonar
git clone https://github.com/MIGUELLEMOS777/QA---PROJETO-FINAL.git
cd QA---PROJETO-FINAL

# 2. Instalar as dependências
npm install

# 3. Executar todos os testes
npm test
```

Ao final, o Cypress exibe uma tabela-resumo com cada spec aprovado (✔) ou reprovado.

### Outros comandos

| Comando | O que faz |
|---------|-----------|
| `npm run cy:open` | Abre a interface visual do Cypress |
| `npm run test:sauce` | Roda só os cenários da vitrine e compra |
| `npm run test:orange` | Roda só os cenários do painel administrativo |
| `npm run test:automation` | Roda só os cenários de merchandising |

---

## 🗂️ Estrutura

```
.
├── cypress/
│   ├── e2e/
│   │   └── projetoFinal/
│   │       ├── saucedemoFluxo.cy.js       # CT-01 a CT-06
│   │       ├── orangeRH.cy.js             # CT-07 a CT-10
│   │       └── automationExercise.cy.js   # CT-11 a CT-13
│   ├── fixtures/
│   │   └── dadosLoja.json                 # massa de dados dos testes
│   └── support/
│       ├── commands.js                    # comandos customizados
│       └── e2e.js                         # configurações globais
├── cypress.config.js                      # timeouts, viewport e opções
├── package.json                           # scripts e dependências
└── README.md
```

---

## 🛠️ Tecnologias

- [Cypress](https://www.cypress.io/) 16.2.0
- JavaScript (ES6)
- Node.js e npm

---

## 👥 Equipe

| Integrante |
|------------|
| **Miguel Lemos** |
| **Gabriel Ferreira** |
