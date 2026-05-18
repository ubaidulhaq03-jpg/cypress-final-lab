describe('Task 1 - UI Functional Testing', () => {

  it('Login Test 1 - Valid Login', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('have.text', 'Products')
  })

  it('Login Test 2 - Invalid Password', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('wrongpassword')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]').should('be.visible')
  })

  it('Login Test 3 - Empty Fields', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]').should('be.visible')
  })

  it('Navigation Test 1', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="shopping-cart-link"]').click()

    cy.url().should('include', 'cart.html')
    cy.get('.title').should('have.text', 'Your Cart')
  })

  it('Navigation Test 2', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('.title').should('have.text', 'Products')

    cy.get('[data-test="shopping-cart-link"]').click()

    cy.get('.title').should('have.text', 'Your Cart')
  })

  it('Form Test 1', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    cy.get('[data-test="shopping-cart-link"]').click()

    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').type('Ubaid')
    cy.get('[data-test="lastName"]').type('Ulhaq')
    cy.get('[data-test="postalCode"]').type('54000')

    cy.get('[data-test="continue"]').click()

    cy.get('.title').should('contain', 'Checkout')
  })

})