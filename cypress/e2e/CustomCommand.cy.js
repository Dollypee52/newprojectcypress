describe('Custom Command Test', function () {
    it('Custom Command', function () {
        cy.visit('https://www.demoblaze.com/');
        cy.clickLink('Samsung galaxy s6');
        cy.get('.name').should('have.text', 'Samsung galaxy s6');
    })
});
/// <reference types="cypress" />