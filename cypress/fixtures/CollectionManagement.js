class CollectionsPage{
     LoginForm = '.bg-white'
    EmailLoginField = '#email'
    PasswordField = '#password'
    ContinueButton = '.ant-form > .justify-center'
    SearchField = '.ant-input'
    SearchButton = '.ant-btn'




    LoginGmail = 'ayanloyesegun+8@gmail.com'
    LoginPassword = 'Password@@1'
    collectionmanagementPage = ':nth-child(7) > .w-full > .font-medium'
    search = '1e60d5d5-32e5-48f2-916a-3e4d265de409'


    setUserLoginForm(){
        cy.get(this.LoginForm).should('exist')
    }

    setUserLoginEmail(){
         cy.get(this.EmailLoginField).should('be.empty').type(this.LoginGmail)
    }

    setUserLoginPassword(){
         cy.get(this.PasswordField).should('be.empty').type(this.LoginPassword)
    }

    setUserLoginButton(){
        cy.get(this.ContinueButton).should('exist').click()
    }

    setCollectionsPage(){
        cy.wait(8000)
        cy.get(this.collectionmanagementPage).click()
    }
 //   setCollectionSearchField(){
 //       cy.get(this.SearchField).should('be.empty').type(this.search)
 //       cy.get(this.SearchButton).click()
 //   }
}
export default CollectionsPage