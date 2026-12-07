// ***********************************************
// Comandos customizados do projeto.
// Evitam repetir os mesmos passos em cada spec.
// Mais informações: https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Sauce Demo: abre a loja e faz login.
 * Uso: cy.loginSauce('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('loginSauce', (usuario, senha) => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type(usuario);
    cy.get('[data-test="password"]').type(senha);
    cy.get('[data-test="login-button"]').click();
});

/**
 * OrangeHRM: abre a tela de login e tenta entrar.
 * Campos vazios são ignorados (o Cypress não aceita type('')),
 * o que permite testar a validação de campos obrigatórios.
 * Uso: cy.loginOrange('Admin', 'admin123')
 */
Cypress.Commands.add('loginOrange', (usuario = '', senha = '') => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    if (usuario) {
        cy.get('input[name="username"]').type(usuario);
    }
    if (senha) {
        cy.get('input[name="password"]').type(senha);
    }
    cy.get('button[type="submit"]').click();
});

/**
 * Automation Exercise: vai até Produtos e pesquisa um termo.
 * Uso: cy.buscarProduto('Blue Top')
 */
Cypress.Commands.add('buscarProduto', (termo) => {
    cy.visit('https://automationexercise.com/');
    cy.contains('a', 'Products').click();
    cy.url().should('include', '/products');
    cy.get('#search_product').type(termo);
    cy.get('#submit_search').click();
    cy.contains('Searched Products').should('be.visible');
});
