export default [
    {
        user: 'Payments',
        bot: [
            'Choose from one of the options below:\n' +
             'Existing Payments\n' +
             'New Payments'
        ]
    },
    {
        user: 'New Payments',
        bot: ['Learn how to make a payment with our Make a Payment guide.'],
        bot1: [
            'Can I help you with anything else?\n' +
              'Yes\n' +
              'Chat With Agent\n' +
              'No'
        ]
    },
    {
        user: 'Yes',
        bot: [
            'Please select an option below or tell me in a few words what you need help with.\n' +
             'Payments\n' + 
             'Reports or Statements\n' +
             'User Entitlements or Access\n' +
             'Claims\n' +
             'Help with something else'
        ]
    },
    {
        user: 'Payments',
        bot: [
            'Choose from one of the options below:\n' +
             'Existing Payments\n' +
             'New Payments'
        ]
    },
    {
        user: 'Existing Payments',
        bot: ['Please enter the reference number']
    },
    {
        user: 'SP2026091401',
        inputType: 'type',
        bot: ['Payment SP2026091401 was processed on',
            'and is currently in Completed status. Funds normally reflect in the beneficiary account within 1-2 business days. You can view the payment advice under Payments > Payment History.'],
        bot1: [
                'Can I help you with anything else?\n' +
              'Yes\n' +
              'Chat With Agent\n' +
              'No'
        ]
    },

]