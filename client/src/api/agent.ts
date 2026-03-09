import axios, { type AxiosResponse } from "axios";
import { Basket } from "model/basket";
import { User, UserFormValues, UserResponse } from "model/user";

axios.defaults.baseURL = 'http://localhost:5000/api';

axios.interceptors.request.use(config => {
    const token = localStorage.getItem('jwt');
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

const responseBody = <T>(response: AxiosResponse<T>) => response.data;

const requests = {
    get: <T>(url: string, params?: URLSearchParams) => axios.get<T>(url, {params}).then(responseBody),
    post: <T>(url: string, body: object) => axios.post<T>(url, body).then(responseBody),
    put: <T>(url: string, body: object) => axios.put<T>(url, body).then(responseBody),
    delete: <T>(url: string) => axios.delete<T>(url).then(responseBody)
};

const Account = {
    login: (user: UserFormValues) => requests.post<UserResponse>('/auth/login', user),
    register: (user: UserFormValues) => requests.post<UserResponse>('/auth/register', user),
    getMe: () => requests.get<UserResponse>('/auth/me'),
    getSavedRecommendations: () => requests.get<{skinType: string, recommendations: any[]}>('/auth/recommendations'),
    updateSkinType: (skinType: string) => requests.put<{message: string, user: User}>('/auth/update-skin', { skinType }),
};

const Products = {
    getSmart: (analysisKey: string) => requests.get<any[]>(`/products/smart?analysisKey=${analysisKey}`),
    list: () => requests.get<any[]>('/products'),
    details: (id: string) => requests.get<any>(`/products/${id}`)
};

const BasketActions = {
    get: () => requests.get<Basket>('/basket'),
    addItem: (productId: string, quantity = 1, discount = 0) => requests.post<Basket>('/basket/add', { productId, quantity, discount }),
    updateQuantity: (productId: string, quantity: number) => requests.put<Basket>('/basket/update-quantity', { productId, quantity }),
    removeItem: (productId: string) => requests.delete<Basket>(`/basket/item/${productId}`),
};

const agent = { Account, Products, BasketActions };
export default agent;