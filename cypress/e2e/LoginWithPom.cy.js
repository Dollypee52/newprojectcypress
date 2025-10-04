/// <reference types="cypress" />
import Login from '../PageObjects/LoginPage';

//General approach without POM
describe('Login to OrangeHRM', () => {
    it('Login Test', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        cy.title().should('eq', 'OrangeHRM');

        cy.get("input[name='username']").type('Admin');
        cy.get("input[name='password']").type('admin123');
        cy.get("button[type='submit']").click();
        cy.get('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module').should('have.text', 'Dashboard');
    })
    // using POM
    it('Login Test', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        
        const lp = new Login();
        lp.enterUsername('Admin');
        lp.enterPassword('admin123');
        lp.clickLogin();
        lp.verifyLogin('Dashboard');
    })

    // Using Fixture

    it.only('Login Test', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        
        cy.fixture('Orangehrm.json').then((data) => {
            
        const lp = new Login();
        lp.enterUsername(data.username);
        lp.enterPassword(data.password);
        lp.clickLogin();
        lp.verifyLogin('Dashboard');
    })


})
})