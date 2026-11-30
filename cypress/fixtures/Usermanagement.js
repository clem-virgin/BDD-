class userManagementPage {

      UserManagement = ':nth-child(2) > .w-full > .font-medium'
    UserSearch = '.ant-input'
    UserSearchButton = '.ant-input-group-addon > .ant-btn'
    UserStatus = '.searchdiv > .flex > :nth-child(2)'
    UserPageNumber = '.ant-pagination-item-3 > a'
    UserpageNumberFour = '.ant-pagination-item-4 > a'
    UserpageNumberFive = '.ant-pagination-item-5 > a'


    UserSearchName = 'eze'

    
    setUserManagement(){
        cy.get(this.UserManagement).click()
    }

    setUserStatus(){
        cy.get(this.UserStatus).eq(0).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Suspended')
            .should('be.visible').click({force: true }).should('exist')
                cy.wait(1000)
        cy.get('.ant-dropdown-menu').contains('Active')
            .should('be.visible').click({force: true }).should('exist')
             cy.wait(1000)
        cy.get(this.UserStatus).trigger('mouseover')
            cy.get('.ant-dropdown-menu').contains('Blocked')
               .should('be.visible').click({force: true })
                 cy.wait(1000)
         cy.get(this.UserStatus).trigger('mouseover')
            cy.get('.ant-dropdown-menu').contains('All')
               .should('be.visible').click({force: true })
        //cy.get('.ant-dropdown')
        //cy.contains('.ant-dropdown-menu-item', 'Active').click({force: true })
    //     cy.contains('Active').should('be.visible').click({force: true })
    //     cy.contains('Blocked').should('exist').click()
    //     cy.contains('Suspended').should('exist').click()
    //     cy.contains('All').should('exist').click()
    // }
    }
    setUserpageNo(){
        cy.get(this.UserPageNumber).click()
             cy.wait(1000)
        cy.get(this.UserpageNumberFour).should('be.visible').click()
             cy.wait(500)
        cy.get(this.UserpageNumberFive).should('be.visible').click()
         }

    setUserSearch(){
        cy.get(this.UserSearch).type(this.UserSearchName)
        cy.get(this.UserSearchButton).click()
    }

    
}
export default userManagementPage