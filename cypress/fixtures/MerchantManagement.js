class MerchantManagementPage{
MerchantMgt = ':nth-child(3) > .w-full > .font-medium'
    ManageMerchant = '.pl-10 > :nth-child(1)'
    ManageMerchantStatus = '.flex > .ant-btn > span'
    ManageBranch = '.text-gray-700'
    MerchantPage = '.ant-pagination-item-2 > a'
    MerchantPage4 = '.ant-pagination-item-4 > a'
    MerchantPage6 = '.ant-pagination-item-6 > a'
    MerchantSearch = '.ant-input'
    MerchantSearchButton = '.ant-input-group-addon > .ant-btn'
    BranchStatus = '.flex > .ant-btn'

    MerchantSearchName = 'Sons'
    BranchSearchName = 'name'


    setMerchantManage(){
        cy.get(this.MerchantMgt).click()
        cy.get(this.ManageMerchant).click()
        //cy.get(this.MerchantMgt).click()
        //cy.get(this.ManageBranch).click()
    }

    setStatusManageMerchant(status){
      cy.get(this.ManageMerchantStatus).trigger('mouseover')
                 cy.get('.ant-dropdown-menu').contains('Suspended')
               .should('be.visible').click({force: true }) 
                   cy.wait(1000)
         cy.get('.ant-dropdown-menu').contains('Active')
            .should('be.visible').click({force: true }).should('exist')
             cy.wait(1000)
         cy.get(this.ManageMerchantStatus).trigger('mouseover')
              cy.get('.ant-dropdown-menu').contains('All')
                  .should('be.visible').click({force: true }).should('exist')
    }

    setManageMerchantPages(){
        cy.get(this.MerchantPage).click()
            cy.wait(500)
        cy.get(this.MerchantPage4).click()
            cy.wait(500)
        cy.get(this.MerchantPage6).click()
    }

    setMerchanctSearch(){
        cy.get(this.MerchantSearch).type(this.MerchantSearchName)
        cy.get(this.MerchantSearchButton).click()
    }

    setManageBranch(){
        cy.get(this.MerchantMgt).click()
        cy.get(this.ManageBranch).click()
      //  cy.contains('div', 'Manage Branch').click()
    }

    setStatusBranchManagement(status){
        cy.get(this.BranchStatus).trigger('mouseover')
                 cy.get('.ant-dropdown-menu').contains('Suspended')
               .should('be.visible').click({force: true }) 
                   cy.wait(1000)
         cy.get('.ant-dropdown-menu').contains('Active')
            .should('be.visible').click({force: true }).should('exist')
             cy.wait(1000)
         cy.get(this.BranchStatus).trigger('mouseover')
              cy.get('.ant-dropdown-menu').contains('All')
                  .should('be.visible').click({force: true }).should('exist')
    }

    setBranchName(){
        cy.get(this.MerchantSearch).type(this.BranchSearchName)
        cy.get(this.MerchantSearchButton).click()
    }
}
export default MerchantManagementPage