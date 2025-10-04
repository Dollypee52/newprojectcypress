/// <reference types="cypress" />

describe('Hooks demo', () => {
    before(() => {
        // runs once before all tests in the block
        cy.log('This is before all tests');
    });

    beforeEach(() => {
        // runs before each test in the block
        cy.log('This is before each test');
    });

    afterEach(() => {
        // runs after each test in the block
        cy.log('This is after each test');
    });

    after(() => {
        // runs once after all tests in the block
        cy.log('This is after all tests');
    });

    it('Test 1', () => {
        cy.log('Executing Test 1');
        expect(true).to.equal(true);
    });

    it('Test 2', () => {
        cy.log('Executing Test 2');
        expect(true).to.equal(true);
    });
});