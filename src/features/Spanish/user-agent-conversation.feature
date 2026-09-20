Feature: Verify user and agent conversations in Spanish

    Background: Login to Swift Payments and Open Chatbot
        Given user logs in to Swift Payments
        Given user sets the language to 'Spanish'

    @AvengersHub @UserAgentConnection @Regression @Smoke @Spnaish
    Scenario: Verify user and agent able to connect successfully and agent can end the conversation
        Given agent logs in to Avengers Hub
        And agent changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Ayuda con otra cosa' message and expects to see 1 responses
        Then user verifies system message "Le voy a conectar con un agente que podrá ayudarle. Tenga en cuenta que en algunos países el soporte de agentes solo está disponible en inglés. Para solicitar soporte en su idioma, indíquelo al agente y le guiará en los siguientes pasos."
        Then agent accepts the request
        And user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        And agent performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} ha finalizado la conversación. Gracias por contactar con Swift Payments."
        And user logs out from Swift Payments
        And agent logs out from Avengers Hub

    @AvengersHub @ClosePage @Regression @Spanish
    Scenario: Verify when agent 1 close the page then agent 2 receive the request
        Given agent 1 logs in to Avengers Hub
        And agent 1 changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Ayuda con otra cosa' message and expects to see 1 responses
        Then user verifies system message "Le voy a conectar con un agente que podrá ayudarle. Tenga en cuenta que en algunos países el soporte de agentes solo está disponible en inglés. Para solicitar soporte en su idioma, indíquelo al agente y le guiará en los siguientes pasos."
        Then agent 1 accepts the request
        And user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        And agent 2 logs in to Avengers Hub
        And agent 2 changes status to 'Go Available'
        When agent 1 closes the page
        Then user verifies system message "El agente se ha desconectado; esta conversación se está reencolando con prioridad."
        And agent 2 accepts the request
        And user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        And agent 2 performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} ha finalizado la conversación. Gracias por contactar con Swift Payments."
        And user logs out from Swift Payments
        And agent 2 logs out from Avengers Hub

    @AvengersHub @DeclineRequest @Regression @Spanish
    Scenario: Verify when agent 1 declines the request then agent 2 receive the request
        Given agent 1 logs in to Avengers Hub
        And agent 1 changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Ayuda con otra cosa' message and expects to see 1 responses
        Then user verifies system message "Le voy a conectar con un agente que podrá ayudarle. Tenga en cuenta que en algunos países el soporte de agentes solo está disponible en inglés. Para solicitar soporte en su idioma, indíquelo al agente y le guiará en los siguientes pasos."
        And agent 2 logs in to Avengers Hub
        Then agent 1 declines the request
        And agent 2 changes status to 'Go Available'
        When agent 2 accepts the request
        Then user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        And agent 2 performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} ha finalizado la conversación. Gracias por contactar con Swift Payments."
        And user logs out from Swift Payments
        And agent 2 logs out from Avengers Hub
        And agent 1 logs out from Avengers Hub

    @AvengersHub @Transcrit @Regression @Spanish
    Scenario: Verify user and agent able to download the transcript of the conversation
        Given agent logs in to Avengers Hub
        And agent changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Ayuda con otra cosa' message and expects to see 1 responses
        Then user verifies system message "Le voy a conectar con un agente que podrá ayudarle. Tenga en cuenta que en algunos países el soporte de agentes solo está disponible en inglés. Para solicitar soporte en su idioma, indíquelo al agente y le guiará en los siguientes pasos."
        Then agent accepts the request
        And user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        When user sends 'Need help with payments' message to agent
        And agent sends 'let me check the status' message to user
        And agent performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} ha finalizado la conversación. Gracias por contactar con Swift Payments."
        And user downloads the transcript
        And agent downloads the transcript
        And user logs out from Swift Payments
        And agent logs out from Avengers Hub