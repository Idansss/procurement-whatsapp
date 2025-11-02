export declare enum UserRole {
    SUPER_ADMIN = "SUPER_ADMIN",
    ADMIN = "ADMIN",
    BUYER = "BUYER",
    APPROVER = "APPROVER",
    AUDITOR = "AUDITOR",
    VENDOR = "VENDOR",
    GUEST = "GUEST"
}
export declare enum UserStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    SUSPENDED = "SUSPENDED",
    PENDING = "PENDING"
}
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    status: UserStatus;
    organization?: string;
    department?: string;
    timezone?: string;
    locale?: string;
    mfaEnabled: boolean;
    lastLoginAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateUserDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    organization?: string;
    department?: string;
    timezone?: string;
    locale?: string;
}
export interface UpdateUserDto {
    firstName?: string;
    lastName?: string;
    department?: string;
    timezone?: string;
    locale?: string;
    status?: UserStatus;
}
export interface UserProfile extends Omit<User, 'password'> {
    permissions: string[];
}
//# sourceMappingURL=user.types.d.ts.map