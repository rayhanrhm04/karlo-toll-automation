describe('Overview Page', () => {
    beforeEach(() => {
        cy.login();
        cy.visit('/dashboard')
    })
    it ('should display the overview page correctly', () => {
        // cy.contains("Overview").should('be.visible');
        cy.contains("Total gates").should('be.visible');
        cy.contains("Gate in").should('be.visible');
        cy.contains("Toll rate list").should('be.visible');
        cy.get("#dashboard-search-input").should('be.visible').type("Airmadidi");
    })

    it ('should filter have handle if search data is enough', () => {
        cy.get("#dashboard-search-input").should('be.visible').type("Airmajengjeng");
    })

    it ('show data gate with prepaid filter', () => {
        cy.get("#dashboard-search-input").should('be.visible');
        cy.get("#dashboard-filter-toggle-button").should('be.visible').click();
        cy.get("#dashboard-prepaid-filter-select").should('be.visible').select("Ya");
    })

    it ('show data gate without prepaid filter', () => {
        cy.get("#dashboard-search-input").should('be.visible');
        cy.get("#dashboard-filter-toggle-button").should('be.visible').click();
        cy.get("#dashboard-prepaid-filter-select").should('be.visible').select("Tidak");
    })

    it ('show data gate in only', () => {
        cy.get("#dashboard-search-input").should('be.visible');
        cy.get("#dashboard-filter-toggle-button").should('be.visible').click();
        cy.get("#dashboard-gate-filter-select").should('be.visible').select("in");
    })

    it ('show data gate out only', () => {
        cy.get("#dashboard-search-input").should('be.visible');
        cy.get("#dashboard-filter-toggle-button").should('be.visible').click();
        cy.get("#dashboard-gate-filter-select").should('be.visible').select("out");
    })

    it ('choose reset filters', () => {
        cy.get("#dashboard-search-input").should('be.visible');
        cy.get("#dashboard-filter-toggle-button").should('be.visible').click();
        cy.get("#dashboard-gate-filter-select").should('be.visible').select("out");
        cy.wait(1000);
        cy.get("#dashboard-reset-filters-button").should('be.visible').click();
    })

    it ('Open the sidebar to make sure the sidebar is working', () => {
        cy.get("#sidebar-toggle-button").should('be.visible').click();
    })

    it ('Should have details button on the table', () => {
        cy.get("#dashboard-gate-details-67064659dbdb01dae95feed5-button").should('be.visible')
    })

    it ('Should have details button on the table and click it', () => {
        cy.get("#dashboard-gate-details-67064659dbdb01dae95feed5-button").should('be.visible').click();
    })

    it ('Should have edit price', () => {
        cy.get("#dashboard-gate-details-67064659dbdb01dae95feed5-button").should('be.visible').click();
        cy.get("#gate-detail-toll-price-edit-button").should('be.visible').click();
        cy.get("#gate-detail-toll-row-0-class-1-price-input").should('be.visible').clear().type("11000");
        cy.get("#gate-detail-toll-price-save-button").should('be.visible').click();
    })

     it ('edit price with null value', () => {
        cy.get("#dashboard-gate-details-67064659dbdb01dae95feed5-button").should('be.visible').click();
        cy.get("#gate-detail-toll-price-edit-button").should('be.visible').click();
        cy.get("#gate-detail-toll-row-0-class-1-price-input").should('be.visible').clear();
        cy.get("#gate-detail-toll-price-save-button").should('be.visible').click();
    })

     it ('edit toll gate name', () => {
        cy.get("#dashboard-gate-details-67064659dbdb01dae95feed5-button").should('be.visible').click();
        cy.get("#gate-detail-toll-price-edit-button").should('be.visible').click();
        cy.get("#gate-detail-name-edit-button").click();
        cy.get("#gate-detail-name-input").clear().type("Airmadidi Toll");
        cy.get("#gate-detail-name-save-button").should('be.visible').click();
        cy.get("#gate-detail-toll-price-save-button").should('be.visible').click();
    })

})