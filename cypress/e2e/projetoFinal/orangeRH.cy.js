/// <reference types="cypress"/>

describe('Painel Administrativo da Loja Gamer - Autenticação (OrangeHRM)', () => {
    let dados;

    before(() => {
        cy.fixture('dadosLoja').then((d) => {
            dados = d;
        });
    });

    it('CT-08: Não deve permitir login com credenciais inválidas', () => {
        cy.loginOrange(dados.orange.invalido.usuario, dados.orange.invalido.senha);

        cy.get('.oxd-alert-content-text').should('contain.text', 'Invalid credentials');
        cy.url().should('include', '/auth/login');
    });

    it('CT-09: Deve exigir usuário e senha ao tentar entrar com campos vazios', () => {
        cy.loginOrange();

        cy.get('.oxd-input-field-error-message')
            .should('have.length', 2)
            .and('contain.text', 'Required');
        cy.url().should('include', '/auth/login');
    });
});

describe('Painel Administrativo da Loja Gamer - Gestão de usuários (OrangeHRM)', () => {
    let dados;

    before(() => {
        cy.fixture('dadosLoja').then((d) => {
            dados = d;
        });
    });

    beforeEach(() => {
        // Administrador da loja acessa o painel interno
        cy.loginOrange(dados.orange.admin.usuario, dados.orange.admin.senha);
        cy.get('.oxd-topbar-header-breadcrumb').should('contain.text', 'Dashboard');
        cy.contains('.oxd-main-menu-item', 'Admin').click();
        cy.url().should('include', '/admin/viewSystemUsers');
    });

    it('CT-07: Deve filtrar um usuário existente da equipe da loja', () => {
        // Pesquisar o usuário no filtro
        cy.get('.oxd-form .oxd-input').type(dados.orange.usuarioBuscado);
        cy.get('button[type="submit"]').click();

        // Validar que a tabela de resultados mostra o usuário pesquisado
        cy.get('.oxd-table-body').should('contain.text', dados.orange.usuarioBuscado);
    });

    it('CT-10: Deve informar quando o usuário pesquisado não existe', () => {
        cy.get('.oxd-form .oxd-input').type(dados.orange.usuarioInexistente);
        cy.get('button[type="submit"]').click();

        cy.contains('No Records Found').should('be.visible');
    });
});
