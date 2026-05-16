describe('Checkout Functionality', () => {

  beforeEach(() => {

    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')

    cy.get('#login-button').click()

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()

    cy.get('.shopping_cart_link').click()
  })

  it('Verify successful checkout', () => {

    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').type('Aadesh')
    cy.get('[data-test="lastName"]').type('Tester')
    cy.get('[data-test="postalCode"]').type('122001')

    cy.get('[data-test="continue"]').click()

    cy.get('[data-test="finish"]').click()

    cy.contains('Thank you for your order!')
      .should('be.visible')
  })
})