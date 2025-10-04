import 'cypress-file-upload';
/// <reference types="cypress" />

describe('File upload demo', () => {
    before(() => {
        cy.visit('https://the-internet.herokuapp.com/upload');
    });

    it('Upload file', () => {
        const fileName = 'Release_Note_SERT_QA.pdf';
        cy.get('#file-upload').attachFile(fileName);
        cy.get('#file-submit').click();
        cy.wait(5000);
        cy.get('h3').should('have.text', 'File Uploaded!');
        //cy.get('#uploaded-files').should('have.text', fileName);
    });

    it.only('Upload file', () => {
        const fileName = 'Release_Note_SERT_QA.pdf';
        cy.get('#file-upload').attachFile({filePath:'Release_Note_SERT_QA.pdf',fileName:'myfile.pdf'});
        cy.get('#file-submit').click();
        cy.wait(5000);
        cy.get('h3').should('have.text', 'File Uploaded!');


});
});
