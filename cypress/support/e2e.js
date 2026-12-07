// ***********************************************************
// Arquivo carregado automaticamente antes de cada spec.
// Configurações globais do projeto ficam aqui.
// Mais informações: https://on.cypress.io/configuration
// ***********************************************************

// Importa os comandos customizados
import './commands'

// Os sites testados (OrangeHRM, Automation Exercise) disparam erros de
// JavaScript próprios e exibem anúncios que geram exceções. Esses erros
// não têm relação com o código de teste, então o Cypress não deve
// interromper a execução por causa deles. As validações (should)
// continuam valendo normalmente.
Cypress.on('uncaught:exception', () => false);
