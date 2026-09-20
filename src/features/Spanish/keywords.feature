Feature: Verify keywords in Spanish

    @SwiftPayments @Keywords @Regression @Spanish
    Scenario: Verify the keywords in Spanish
        Given user logs in to Swift Payments
        Given user sets the language to 'Spanish'
        When user launches chatbot and waits for onborading options
        When user sends 'Olvidé mi Contraseña' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Elija una de las siguientes opciones:
        Desbloquear Usuario
        Olvidé mi Contraseña
        Token Móvil
        """
        When user sends 'Descargar Informe' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Elija una de las siguientes opciones:
        Descargar Informe
        Verificar Informe
        Crear Plantilla de Informe
        Programar Informe
        """
        When user sends 'test' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Lo siento, no le he entendido bien. Seleccione una de las opciones a continuación.
        Pagos
        Informes o Extractos
        Permisos de Usuario o Acceso
        Reclamaciones
        Ayuda con otra
        """
        When user selects 'Pagos' message and expects to see 1 responses
        When user selects 'Pagos Existentes' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Por favor, introduzca el número de referencia
        """
        When user sends 'test' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Eso no parece un número de referencia válido. Introduzca una referencia alfanumérica de 6 a 20 caracteres (por ejemplo SP2026091401).
        """
        When user sends 'test' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Eso no parece un número de referencia válido. Introduzca una referencia alfanumérica de 6 a 20 caracteres (por ejemplo SP2026091401).
        """
        When user sends 'test' message and expects to see 2 responses
        Then user expects to see in response 1:
        """
        No consigo localizar ese pago. Nuestros agentes pueden buscarlo por usted.
        """
        Then user expects to see in response 2:
        """
        ¿Puedo ayudarle con algo más?
        Sí
        Chatear con un Agente
        No
        """
        And user logs out from Swift Payments