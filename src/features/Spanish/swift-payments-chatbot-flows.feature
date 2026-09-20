Feature: Verify all the chatbot flows in Spanish

    Background: Login to Swift Payments and Open Chatbot
        Given user logs in to Swift Payments
        Given user sets the language to 'Spanish'
        When user launches chatbot and waits for onborading options

    @SwiftPayments @PaymentsFlow @Regression @Smoke @Spanish
    Scenario: Verify the Payments flow in Spanish
        Then validates the 'payments' flow
        And user end the current session
        And user logs out from Swift Payments 

    @SwiftPayments @ReportsFlow @Regression @Smoke @Spanish
    Scenario: Verify the reports or statements flow in Spanish
        Then validates the 'reports_or_statements' flow
        And user end the current session
        And user logs out from Swift Payments 

    @SwiftPayments @EntitlementsFlow @Regression @Smoke @Spanish
    Scenario: Verify the user entitlements or access or statements flow in Spanish
        Then validates the 'user_entitlements_or_access' flow
        And user end the current session
        And user logs out from Swift Payments 

    @SwiftPayments @ClainsFlow @Regression @Smoke @Spanish
    Scenario: Verify the claims flow in Spanish
        Then validates the 'claims' flow
        And user end the current session
        And user logs out from Swift Payments 
    