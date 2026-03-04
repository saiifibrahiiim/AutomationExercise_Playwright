export class LoginTestData {
    // Valid credentials to be used across tests
    public static readonly VALID_USER = {
        name: 'Saif Automation',
        email: 'saif_valid_test@yopmail.com', // Let's use a static email that we might register once or assume exists
        password: 'ValidPassword123!'
    };

    // Invalid credentials
    public static readonly INVALID_USER = {
        email: 'invalid_user_999@yopmail.com',
        password: 'WrongPassword!'
    };

    // Test Case 5: Existing email
    public static readonly EXISTING_USER = {
        name: 'Duplicate User',
        email: 'saif_valid_test@yopmail.com' // Should be the same as valid user so it triggers existing email error
    };
}
