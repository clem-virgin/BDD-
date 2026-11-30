import {elements} from '../fixtures/proximaElements'
import DashboardPage from '../fixtures/classDashboard'
import userManagementPage from '../fixtures/Usermanagement'
import MerchantManagementPage from '../fixtures/MerchantManagement'
import TransactionMerchantPage from '../fixtures/TransactionMerchant'
const dash = new DashboardPage
const usermanage = new userManagementPage
const Merchant = new MerchantManagementPage
const Transaction = new TransactionMerchantPage
describe ('ProximaProject', () => {
    beforeEach(()=>{
    // cy.visit('/')
    })
})

it ('Verify User Login Successfully', () => {
    cy.visit('https://admin.proxima.ng/')
    pageLoadTimeout: 120000,
    cy.get(elements.LoginForm).should('exist')
    cy.get(elements.EmailLoginField).should('be.empty').type(elements.LoginGmail)
    cy.get(elements.PasswordField).should('be.empty').type(elements.LoginPassword)
    cy.get(elements.ContinueButton).should('exist').click()
    cy.wait(8000)

    dash.setOverviewPage()
    dash.setStartDate('Yesterday')
    dash.setStartDate('This week')
    dash.setStartDate('This month')
    dash.setAllTransaction()
    dash.setPerformanceAgents()
   
    usermanage.setUserManagement()
    usermanage.setUserStatus()
    usermanage.setUserpageNo()
    usermanage.setUserSearch()

    Merchant.setMerchantManage()
 //   Merchant.setStatusManageMerchant()
 //  Merchant.setManageMerchantPages()
  //  Merchant.setMerchanctSearch()
 //   Merchant.setMerchantManage()
    Merchant.setManageBranch()
  //  Merchant.setStatusBranchManagement()
  //  Merchant.setManageMerchantPages()
  //  Merchant.setBranchName()

    Transaction.setTransactionmanagementPage()
    Transaction.setMerchantFlow()
    Transaction.setTransactionType()
    Transaction.setTransactionStatus()
//    Transaction.setTransactionPages()
    Transaction.setTransactionAgentButton()
    Transaction.setAgentFlow()
    Transaction.setAgentTransactionType()
    Transaction.setAgentTransactionStatus()
})