/// <reference types="cypress"/>

describe('Merchandising da Loja Gamer - Busca e Carrinho (Automation Exercise)', () => {
    let dados;

    before(() => {
        cy.fixture('dadosLoja').then((d) => {
            dados = d;
        });
    });

    it('CT-11: Deve buscar uma camiseta de brinde, adicionar ao carrinho e validar no resumo', () => {
        // 1. Acessar a loja, abrir Produtos e pesquisar a camiseta do merchandising
        cy.buscarProduto(dados.automation.brinde);

        // 2. Adicionar o primeiro resultado ao carrinho
        cy.get('.productinfo a.add-to-cart').first().click();

        // 3. Clicar em "View Cart" dentro do modal de confirmação
        cy.contains('u', 'View Cart').click();

        // 4. Validar produto e quantidade na tabela do carrinho
        cy.get('#cart_info_table').should('contain.text', dados.automation.brinde);
        cy.get('.cart_quantity button').should('have.text', '1');
    });

    it('CT-12: Não deve listar produtos quando a busca não tem resultado', () => {
        cy.buscarProduto(dados.automation.termoSemResultado);

        cy.get('.productinfo').should('not.exist');
    });

    it('CT-13: Deve remover o brinde do carrinho', () => {
        cy.buscarProduto(dados.automation.brinde);
        cy.get('.productinfo a.add-to-cart').first().click();
        cy.contains('u', 'View Cart').click();
        cy.get('#cart_info_table').should('contain.text', dados.automation.brinde);

        cy.get('.cart_quantity_delete').first().click();

        cy.contains('Cart is empty!').should('be.visible');
    });
});
