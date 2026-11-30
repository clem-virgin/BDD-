class TransactionMerchantPage {
    TransactionManagement = ':nth-child(6) > .w-full > .font-medium'
    merchantFlow = '.searchdiv > .flex > :nth-child(1)'
    TransactionType = '.searchdiv > .flex > :nth-child(2)'
    TransactionStatus = '.searchdiv > .flex > :nth-child(3)'
    TransactionPageNumber = '.ant-pagination-item-3 > a'
    TransactionPageNumber5 = '.ant-pagination-item-5 > a'
    TransactionPageNumber7 = '.ant-pagination-item-7 > a'
    TransactionPageNumber9 = '.ant-pagination-item-9 > a'
    TransactionAgentButton = '.border-b-0 > .cursor-pointer'

    agentFlow = '.searchdiv > .flex > :nth-child(1)'
    agentType = '.searchdiv > .flex > :nth-child(2)'
    agentStatus = '.searchdiv > .flex > :nth-child(3)'

    setTransactionmanagementPage() {
        cy.get(this.TransactionManagement).click()
    }

    setMerchantFlow() {
        cy.get(this.merchantFlow).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Debit')
            .should('be.visible').click({ force: true }).should('exist')
        cy.wait(1000)
        cy.get('.ant-dropdown-menu').contains('Credit')
            .should('be.visible').click().should('exist')
        cy.wait(1000)
        cy.get(this.merchantFlow).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('All Flows')
            .should('be.visible').click()
        cy.wait(1000)
    }

    setTransactionType() {
        cy.get(this.TransactionType).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Purchase')
            .should('be.visible').click()
        cy.wait(1000)
        cy.get('.ant-dropdown-menu').contains('Reversal')
            .should('be.visible').click().should('exist')
        cy.wait(1000)
        cy.get(this.TransactionType).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Transfer')
            .should('be.visible').click()
        cy.wait(1000)
        cy.get(this.TransactionType).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Account Transfer')
            .should('be.visible').click()
        cy.wait(1000)
        cy.get(this.TransactionType).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('All Types')
            .should('be.visible').click()
        cy.wait(1000)
    }

    setTransactionStatus() {
        cy.get(this.TransactionStatus).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Pending')
            .should('be.visible').click()
        cy.wait(1000)
        cy.get('.ant-dropdown-menu').contains('Failed')
            .should('be.visible').click().should('exist')
        cy.wait(1000)
        cy.get(this.TransactionStatus).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Reversed')
            .should('be.visible').click()
        cy.wait(1000)
        cy.get(this.TransactionStatus).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('Successful')
            .should('be.visible').click()
        cy.wait(1000)
        cy.get(this.TransactionStatus).trigger('mouseover')
        cy.get('.ant-dropdown-menu').contains('All Status')
            .should('be.visible').click()
        cy.wait(1000)
    }

    setTransactionPages() {
        cy.get(this.TransactionPageNumber).click()
        cy.wait(1000)
        cy.get(this.TransactionPageNumber5).click()
        cy.wait(1000)
        cy.get(this.TransactionPageNumber7).click()
        cy.wait(1000)
        cy.get(this.TransactionPageNumber9).click()
        cy.wait(1000)
    }

    setTransactionAgentButton() {
        cy.get(this.TransactionAgentButton).click()
        cy.wait(1000)
    }

    setAgentFlow() {
        cy.get(this.agentFlow).should('be.visible').click()
        cy.wait(500)
        cy.get(this.agentFlow).trigger('mouseover')
        cy.get('.ant-dropdown-menu-item').contains('Debit')
            .should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentFlow).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Credit').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentFlow).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'All Flows').should('be.visible')
            .click({ force: true })
        cy.wait(1000)

    }

    setAgentTransactionType() {
        cy.get(this.agentType).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Transfer').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentType).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Bills Payment').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentType).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Reversal').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentType).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'All Types').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
    }

    setAgentTransactionStatus() {
        cy.get(this.agentStatus).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Successful').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentStatus).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Pending').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentStatus).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'Failed').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
        cy.get(this.agentStatus).should('be.visible').click()
        cy.contains('.ant-dropdown-menu-item', 'All Status').should('be.visible')
            .click({ force: true })
        cy.wait(1000)
    }
}
export default TransactionMerchantPage