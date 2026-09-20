Feature: Verify the post chat survey English

    @SwiftPayments @PostChatSurvey @Regression @English
    Scenario: Verify post chat surevy in English
        Given user logs in to Swift Payments
        Given user sets the language to 'English'
        When user launches chatbot and waits for onborading options
        When user selects 'Payments' message and expects to see 1 responses
        When user selects 'New Payments' message and expects to see 2 responses
        When user selects 'No' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Before you go, how would you rate your experience today?
        1 - Poor
        2 - Fair
        3 - Good
        4 - Very Good
        5 - Excellent
        """
        When user selects '5 - Excellent' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Thank you! Is there anything we could do better? Type your feedback below (or type "skip").
        """
        When user sends 'No' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Thank you for your feedback. Have a great day!
        """
        And user logs out from Swift Payments

    