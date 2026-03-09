export interface User {
    name: string;
    email: string;
    skinType: string;
    dateOfBirth: string;
    token?: string;
}

export interface UserResponse {
    token: string;
    user: {
        name: string;
        email: string;
        skinType: string;
        dateOfBirth: string;
    };
}

export interface UserFormValues {
    name?: string;
    email: string;
    password: string;
    dateOfBirth?: string;
    skinType?: string;
}