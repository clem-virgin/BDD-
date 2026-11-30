class DashboardPage {
    Overview = ':nth-child(1) > .w-full > .font-medium'
    StartDate = '.content > .flex > .ant-space > .ant-space-item > .ant-picker > :nth-child(1) > input'
    //TransactionTrend = '.h-\[492px\] > .justify-between > :nth-child(2) > :nth-child(2) > :nth-child(1)'
    AllTransaction = '.justify-between > :nth-child(2) > :nth-child(2) > :nth-child(2)'
    PerformanceAgents = ':nth-child(1) > .flex-col > .flex > .border-b-0 > .cursor-pointer'
    //TransactionAgents = ':nth-child(2) > :nth-child(2) > .border-\[\#E5E5E5\] > .border-b-0 > .cursor-pointer'
  


    setOverviewPage(){
        cy.get(this.Overview).click()
    }

    setStartDate(option){
        cy.get(this.StartDate).click()
        cy.contains(option)
        .click()
    }

    setAllTransaction(option){
        cy.get(this.AllTransaction).should('be.visible').select('Deposit')
        cy.get(this.AllTransaction).should('be.visible').select('Refund')
        cy.get(this.AllTransaction).should('be.visible').select('Airtime')
        cy.get(this.AllTransaction).should('be.visible').select('Collections')
    }

    setPerformanceAgents(){
        cy.get(this.PerformanceAgents).click()
    }

    
}
export default DashboardPage