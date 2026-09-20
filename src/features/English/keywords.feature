Feature: Verify keywords in English

    @SwiftPayments @Keywords @Regression @English
    Scenario: Verify the keywords in English
        Given user logs in to Swift Payments
        Given user sets the language to 'English'
        When user launches chatbot and waits for onborading options
        When user sends 'forgot password' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Choose from one of the options below:
        Unlock User
        Forgot Password
        Mobile Token
        """
        When user sends 'download report' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Choose from one of the options below:
        Download Report
        Verify Report
        Create Report Template
        Schedule Report
        """
        When user sends 'test' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Sorry, I didn't quite get that. Please select one of the options below.
        Payments
        Reports or Statements
        User Entitlements or Access
        Claims
        Help with something else
        """
        When user selects 'Payments' message and expects to see 1 responses
        When user selects 'Existing Payments' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        Please enter the reference number
        """
        When user sends 'test' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        That doesn't look like a valid reference number. Please enter a 6-20 character alphanumeric reference (for example SP2026091401).
        """
        When user sends 'test' message and expects to see 1 responses
        Then user expects to see in response 1:
        """
        That doesn't look like a valid reference number. Please enter a 6-20 character alphanumeric reference (for example SP2026091401).
        """
        When user sends 'test' message and expects to see 2 responses
        Then user expects to see in response 1:
        """
        I'm having trouble locating that payment. Our agents can look it up for you.
        """
        Then user expects to see in response 2:
        """
        Can I help you with anything else?
        Yes
        Chat With Agent
        No
        """
        And user logs out from Swift Payments