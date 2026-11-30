describe('Activity Logs Page', () => {
    beforeEach(() => {
        cy.login();
        cy.visit('/dashboard')
    })

    it ('should display the activity logs page correctly', () => {
        cy.get("#sidebar-toggle-button").should('be.visible').click();
        cy.get("#sidebar-activity-log-link").should('be.visible').click();
        cy.url().should('include', '/activity-log');
        cy.contains("Activity Log").should('be.visible');
    })

    it ('should be open view changed pages', () => {
        cy.get("#sidebar-toggle-button").should('be.visible').click();
        cy.get("#sidebar-activity-log-link").should('be.visible').click();
        cy.url().should('include', '/activity-log');
        cy.contains("Activity Log").should('be.visible');
        cy.get("#activity-view-changes-6ad5ccbe10e2bff10b567554-button").should('be.visible').click();
    })
})