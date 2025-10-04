/// <reference types="cypress" />

describe('Capture Screenshot', function () {
    it('Screenshots', function () {
        cy.visit('https://www.demoblaze.com/')
        cy.get('#nava').screenshot('logo')  //screenshot of single element
        cy.screenshot('homepage')  //screenshot of full page
    })
});