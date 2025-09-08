// src/core/domain/entities/Auth.ts
export interface LoginCredentials {
    clientCode: string;
    userName: string;
    password: string;
    empBarCode: string;
    empPinCode: number;
    deviceID: number;
}

export interface LoginResponse {
    status: string;
    message: string;
    cLicenses: string;
    data: string;
}

export interface DecryptedData {
    Result:string;
    EmpName: number;
    UserName: string;
    JobName: string;
}