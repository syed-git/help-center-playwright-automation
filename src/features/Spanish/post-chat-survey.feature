Feature: Verify the post chat survey Spanish

    @SwiftPayments @PostChatSurvey @Regression @Spanish
    Scenario: Verify post chat surevy in Spanish
        Given user logs in to Swift Payments
        Given user sets the language to 'Spanish'
        When user launches chatbot and waits for onborading options
        When user selects 'Pagos' message and expects to see 1 responses
        When user selects 'Nuevos Pagos' message and expects to see 2 responses
        When user selects 'No' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Antes de irse, ¿cómo valoraría su experiencia de hoy?
        1 - Malo
        2 - Regular
        3 - Bueno
        4 - Muy Bueno
        5 - Excelente
        """
        When user selects '5 - Excelente' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        ¡Gracias! ¿Hay algo que podamos mejorar? Escriba sus comentarios a continuación (o escriba "omitir").
        """
        When user sends 'No' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Gracias por sus comentarios. ¡Que tenga un buen día!
        """
        And user logs out from Swift Payments

    