Feature: Verify Transfer Coversation in English

    @AvengersHub @TransferConvo @Regression @English
    Scenario: Verify when agent 1 close the page then agent 2 receive the request
        Given user logs in to Swift Payments
        Given user sets the language to 'English'
        Given agent 1 logs in to Avengers Hub
        And agent 1 changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Help with something else' message and expects to see 1 responses
        Then user verifies system message "Let me route you to a live agent who should be able to help. Please note that in some countries, agent support may only be available in English. To request support in your local language, notify the agent and they'll guide you on next steps."
        Then agent 1 accepts the request
        And user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        And agent 2 logs in to Avengers Hub
        And agent 2 changes status to 'Go Available'
        When agent 1 transfers the conversation to agent 2
        Then user verifies system message "This conversation is being transferred to another agent."
        Then agent 2 accepts the request
        And user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        And agent 2 performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} has ended the conversation. Thank you for contacting Swift Payments."
        And user logs out from Swift Payments
        And agent 1 logs out from Avengers Hub
        And agent 2 logs out from Avengers Hub
