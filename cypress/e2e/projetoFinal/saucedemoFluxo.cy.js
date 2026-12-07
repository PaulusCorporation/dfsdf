/// <reference types="cypress"/>

describe('Loja Gamer - Acesso do cliente (Sauce Demo)', () => {
    let dados;

    before(() => {
        cy.fixture('dadosLoja').then((d) => {
            dados = d;
        });
    });

    it('CT-02: Não deve permitir login com senha incorreta', () => {
        cy.loginSauce(dados.sauce.senhaErrada.usuario, dados.sauce.senhaErrada.senha);

        cy.get('[data-test="error"]').should('contain.text', 'do not match any user');
        cy.url().should('not.include', '/inventory');
    });

    it('CT-03: Não deve permitir login de usuário bloqueado', () => {
        cy.loginSauce(dados.sauce.bloqueado.usuario, dados.sauce.bloqueado.senha);

        cy.get('[data-test="error"]').should('contain.text', 'locked out');
        cy.url().should('not.include', '/inventory');
    });
});

describe('Loja Gamer - Compra do cliente (Sauce Demo)', () => {
    let dados;

    before(() => {
        cy.fixture('dadosLoja').then((d) => {
            dados = d;
        });
    });

    beforeEach(() => {
        // Cliente gamer acessa a loja e faz login
        cy.loginSauce(dados.sauce.valido.usuario, dados.sauce.valido.senha);
        cy.url().should('include', '/inventory');
    });

    it('CT-01: Deve comprar a mochila para notebook gamer e finalizar o pedido', () => {
        // 1. Adicionar a mochila (acessório do notebook gamer) ao carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '1');

        // 2. Abrir o carrinho e iniciar o checkout
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();

        // 3. Preencher os dados de entrega do cliente
        cy.get('[data-test="firstName"]').type(dados.cliente.nome);
        cy.get('[data-test="lastName"]').type(dados.cliente.sobrenome);
        cy.get('[data-test="postalCode"]').type(dados.cliente.cep);
        cy.get('[data-test="continue"]').click();

        // 4. Conferir o resumo do pedido e finalizar a compra
        cy.get('.summary_total_label').should('be.visible');
        cy.get('[data-test="finish"]').click();

        // 5. Validar a mensagem de confirmação do pedido
        cy.get('.complete-header').should('have.text', 'Thank you for your order!');
    });

    it('CT-04: Não deve avançar no checkout sem preencher os dados de entrega', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();

        // Tentar continuar com o formulário vazio
        cy.get('[data-test="continue"]').click();

        cy.get('[data-test="error"]').should('contain.text', 'First Name is required');
        cy.url().should('include', '/checkout-step-one');
    });

    it('CT-05: Deve remover um item do carrinho', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '1');

        cy.get('.shopping_cart_link').click();
        cy.get('.cart_item').should('have.length', 1);

        cy.get('[data-test="remove-sauce-labs-backpack"]').click();

        cy.get('.cart_item').should('not.exist');
        cy.get('.shopping_cart_badge').should('not.exist');
    });

    it('CT-06: Deve exibir todos os produtos no catálogo da loja', () => {
        cy.get('.inventory_item').should('have.length', dados.sauce.totalProdutosNoCatalogo);
    });
});
