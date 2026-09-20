Feature: Verify Transfer Coversation in Spanish

    @AvengersHub @TransferConvo @Regression @Spanish
    Scenario: Verify when agent 1 close the page then agent 2 receive the request
        Given user logs in to Swift Payments
        Given user sets the language to 'Spanish'
        Given agent 1 logs in to Avengers Hub
        And agent 1 changes status to 'Go Available'
        When user launches chatbot and waits for onborading options
        When user selects 'Ayuda con otra cosa' message and expects to see 1 responses
        Then user verifies system message "Le voy a conectar con un agente que podrá ayudarle. Tenga en cuenta que en algunos países el soporte de agentes solo está disponible en inglés. Para solicitar soporte en su idioma, indíquelo al agente y le guiará en los siguientes pasos."
        Then agent 1 accepts the request
        And user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        And agent 2 logs in to Avengers Hub
        And agent 2 changes status to 'Go Available'
        When agent 1 transfers the conversation to agent 2
        Then user verifies system message "Esta conversación se está transfiriendo a otro agente."
        Then agent 2 accepts the request
        And user verifies system message "Está conectado con ${avengersHubLoggedInAgent}. Gracias por su paciencia."
        And agent 2 performs 'End conversation' operation
        And user verifies system message "${avengersHubLoggedInAgent} ha finalizado la conversación. Gracias por contactar con Swift Payments."
        And user logs out from Swift Payments
        And agent 1 logs out from Avengers Hub
        And agent 2 logs out from Avengers Hub
