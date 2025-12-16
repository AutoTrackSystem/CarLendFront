import api from './api';
import {
    RegisterClientRequest,
    CreateCompanyRequest,
    LoginRequest,
    AuthResponse,
    Car,
    CreateCarRequest,
    UpdateCarRequest,
    Rental,
    CreateRentalRequest,
    CancelRentalRequest,
    Company,
} from '@/types';

// Auth Services
export const authService = {
    registerClient: async (data: RegisterClientRequest): Promise<AuthResponse> => {
        const formData = new FormData();
        formData.append('Email', data.email);
        formData.append('Password', data.password);
        formData.append('FirstName', data.firstName);
        formData.append('LastName', data.lastName);
        formData.append('DocumentType', data.documentType.toString());
        formData.append('DocumentNumber', data.documentNumber);
        formData.append('BirthDate', data.birthDate);
        formData.append('PrimaryPhone', data.primaryPhone);
        formData.append('Address', data.address);
        formData.append('SelfiePhoto', data.selfiePhoto);
        formData.append('DocumentFront', data.documentFront);
        formData.append('DocumentBack', data.documentBack);
        formData.append('LicenseFront', data.licenseFront);
        formData.append('LicenseBack', data.licenseBack);

        const response = await api.post('/auth/register', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    registerCompany: async (data: CreateCompanyRequest): Promise<AuthResponse> => {
        // Use auth/register-company endpoint instead of admin endpoint
        const response = await api.post('/auth/register-company', data);
        return response.data;
    },

    login: async (data: LoginRequest): Promise<AuthResponse> => {
        const response = await api.post('/auth/login', data);
        return response.data;
    },
};

// Car Services
export const carService = {
    getAll: async (): Promise<Car[]> => {
        const response = await api.get('/Cars');
        return response.data;
    },

    getById: async (id: number): Promise<Car> => {
        const response = await api.get(`/Cars/${id}`);
        return response.data;
    },

    getMyCars: async (): Promise<Car[]> => {
        const response = await api.get('/Cars/my-cars');
        return response.data;
    },

    getByCompany: async (companyId: number): Promise<Car[]> => {
        const response = await api.get(`/Cars/company/${companyId}`);
        return response.data;
    },

    create: async (data: CreateCarRequest): Promise<Car> => {
        const formData = new FormData();
        formData.append('Brand', data.brand);
        formData.append('Model', data.model);
        formData.append('Year', data.year.toString());
        formData.append('Plate', data.plate);
        formData.append('Color', data.color);
        formData.append('CommercialValue', data.commercialValue.toString());
        formData.append('BasePricePerHour', data.basePricePerHour.toString());
        formData.append('SoatExpirationDate', data.soatExpirationDate);
        formData.append('TechExpirationDate', data.techExpirationDate);
        formData.append('MainPhoto', data.mainPhoto);

        const response = await api.post('/Cars', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    update: async (id: number, data: UpdateCarRequest): Promise<Car> => {
        const formData = new FormData();
        formData.append('Brand', data.brand);
        formData.append('Model', data.model);
        formData.append('Year', data.year.toString());
        formData.append('Plate', data.plate);
        formData.append('Color', data.color);
        formData.append('CommercialValue', data.commercialValue.toString());
        formData.append('BasePricePerHour', data.basePricePerHour.toString());
        formData.append('SoatExpirationDate', data.soatExpirationDate);
        formData.append('TechExpirationDate', data.techExpirationDate);
        if (data.mainPhoto) {
            formData.append('MainPhoto', data.mainPhoto);
        }

        const response = await api.put(`/Cars/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await api.delete(`/Cars/${id}`);
    },
};

// Rental Services
export const rentalService = {
    create: async (data: CreateRentalRequest): Promise<Rental> => {
        const response = await api.post('/Rentals', data);
        return response.data;
    },

    getById: async (id: number): Promise<Rental> => {
        const response = await api.get(`/Rentals/${id}`);
        return response.data;
    },

    getMyRentals: async (): Promise<Rental[]> => {
        const response = await api.get('/Rentals/my-rentals');
        return response.data;
    },

    getCompanyRentals: async (): Promise<Rental[]> => {
        const response = await api.get('/Rentals/company-rentals');
        return response.data;
    },

    deliver: async (id: number): Promise<void> => {
        await api.post(`/Rentals/${id}/deliver`);
    },

    complete: async (id: number): Promise<void> => {
        await api.post(`/Rentals/${id}/complete`);
    },

    cancel: async (id: number, data: CancelRentalRequest): Promise<void> => {
        await api.post(`/Rentals/${id}/cancel`, data);
    },
};
