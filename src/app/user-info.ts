export interface UserInfo {
    _id: string;
    firstName: string;
    lastName: string;
    gender: "MALE" | "FEMALE" | string;
    age: number;
    email: string;
    password: string;
    phone: string;
    address: string;
    zipcode: string;
    avatar: string;
    role: string;
    verified: boolean;
    cartID: string;
    chatIds: string[];
}
