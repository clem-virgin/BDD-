
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import CollectionsPage from '../../fixtures/CollectionManagement';
  const collection = new CollectionsPage

Given('I am logged into proxima', () => {
    cy.visit('/')
    collection.setUserLoginForm()
    collection.setUserLoginEmail()
    collection.setUserLoginPassword()
    collection.setUserLoginButton()
});

When('I click on collections management', () => {
    collection.setCollectionsPage()
});

Then('I should see the collections management page', () => {
    cy.contains("Collections Mgt.")
//     .scrollIntoView({ duration: 500 })  // ⬅️ THIS IS MISSING
//   .click()
//     .should("be.visible")
// });

// Then('I should see an ID info when i search for it',() => {
//   collection.setCollectionSearchField()

});
            