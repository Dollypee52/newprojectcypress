describe('Fixtures demo', () => {
    it('Use fixture data in test', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        cy.fixture('Orangehrm').then((y) => {
            cy.get('input[name="username"]').type(y.username);
            cy.get('input[name="password"]').type(y.password);
            cy.get('button[type="submit"]').click();
            cy.title().should('eq', y.expectedTitle);
        });
    });
});


