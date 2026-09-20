Feature: Verify user and agent conversations in English

    Background: Login to Swift Payments and Open Chatbot
        Given user logs in to Swift Payments
        Given user sets the language to 'English'

    @AvengersHub @UserAgentConnection @Regression @Smoke @English
    Scenario: Verify user and agent able to connect successfully and agent can end the conversation
        Given agent logs in to Avengers Hub
        And agent changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Help with something else' message and expects to see 1 responses
        Then user verifies system message "Let me route you to a live agent who should be able to help. Please note that in some countries, agent support may only be available in English. To request support in your local language, notify the agent and they'll guide you on next steps."
        Then agent accepts the request
        And user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        And agent performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} has ended the conversation. Thank you for contacting Swift Payments."
        And user logs out from Swift Payments
        And agent logs out from Avengers Hub

    @AvengersHub @ClosePage @Regression @English
    Scenario: Verify when agent 1 close the page then agent 2 receive the request
        Given agent 1 logs in to Avengers Hub
        And agent 1 changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Help with something else' message and expects to see 1 responses
        Then user verifies system message "Let me route you to a live agent who should be able to help. Please note that in some countries, agent support may only be available in English. To request support in your local language, notify the agent and they'll guide you on next steps."
        Then agent 1 accepts the request
        And user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        And agent 2 logs in to Avengers Hub
        And agent 2 changes status to 'Go Available'
        When agent 1 closes the page
        Then user verifies system message "Agent disconnected, this conversation is being requeued on priority."
        And agent 2 accepts the request
        And user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        And agent 2 performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} has ended the conversation. Thank you for contacting Swift Payments."
        And user logs out from Swift Payments
        And agent 2 logs out from Avengers Hub

    @AvengersHub @DeclineRequest @Regression
    Scenario: Verify when agent 1 declines the request then agent 2 receive the request
        Given agent 1 logs in to Avengers Hub
        And agent 1 changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Help with something else' message and expects to see 1 responses
        Then user verifies system message "Let me route you to a live agent who should be able to help. Please note that in some countries, agent support may only be available in English. To request support in your local language, notify the agent and they'll guide you on next steps."
        And agent 2 logs in to Avengers Hub
        Then agent 1 declines the request
        And agent 2 changes status to 'Go Available'
        When agent 2 accepts the request
        Then user verifies system message "You're connected with ${avengersHubLoggedInAgent}. Thanks for your patience."
        And agent 2 performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} has ended the conversation. Thank you for contacting Swift Payments."
        And user logs out from Swift Payments
        And agent 2 logs out from Avengers Hub
        And agent 1 logs out from Avengers Hub

    @AvengersHub @Transcrit @Regression
    Scenario: Verify user and agent able to download the transcript of the conversation
        Given agent logs in to Avengers Hub
        And agent changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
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