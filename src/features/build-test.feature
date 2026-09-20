Feature: Verify all the chatbot flows in English

    Background: Login to Swift Payments and Open Chatbot
        Given user logs in to Swift Payments
        Given user sets the language to 'English'
        When user launches chatbot and waits for onborading options

    @SwiftPayments @PaymentsFlow @build
    Scenario: Verify the Payments flow in English
        Then validates the 'payments' flow
        And user end the current session
        And user logs out from Swift Payments 

    @SwiftPayments @ReprtsFlow @build
    Scenario: Verify the reports or statements flow in English
        Then validates the 'reports_or_statements' flow
        And user end the current session
        And user logs out from Swift Payments 

    @SwiftPayments @EntitlementsFlow @build
    Scenario: Verify the user entitlements or access or statements flow in English
        Then validates the 'user_entitlements_or_access' flow
        And user end the current session
        And user logs out from Swift Payments 

    @SwiftPayments @ClainsFlow @build
    Scenario: Verify the claims flow in English
        Then validates the 'claims' flow
        And user end the current session
        And user logs out from Swift Payments 

    @AvengersHub @Transcrit @build
    Scenario: Verify user and agent able to download the transcript of the conversation
        Given agent logs in to Avengers Hub
        And agent changes status to 'Go Available'
        When user selects 'Help with something else' message and expects to see 1 responses
        Then user verifies system message "Let me route you to a live agent who should be able to help. Please note that in some countries, agent support may only be available in English. To request support in your local language, notify the agent and they'll guide you on next steps."
        Then agent accepts the request
        And user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        When user sends 'Need help with payments' message to agent
        And agent sends 'let me check the status' message to user
        And agent performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} has ended the conversation. Thank you for contacting Swift Payments."
        And user downloads the transcript
        And agent downloads the transcript
        And user logs out from Swift Payments
        And agent logs out from Avengers Hub