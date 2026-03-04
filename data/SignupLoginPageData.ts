export class SignupLoginPageData {
    public static readonly USERNAME = 'Test Automator';
    public static readonly HEADING = 'New User Signup!';

    // Login Data
    public static readonly LOGIN_HEADING = 'Login to your account';
    public static readonly ERROR_INCORRECT_LOGIN = 'Your email or password is incorrect!';
    public static readonly ERROR_EMAIL_EXISTS = 'Email Address already exist!';

    // Generate unique email dynamically
    public static generateUniqueEmail(): string {
        return `testuser_${Date.now()}@yopmail.com`;
    }
}
