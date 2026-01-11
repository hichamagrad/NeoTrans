import axios from 'axios';

const API_URL = '/api/auth';

export interface User {
    id: string;
    nom: string;
    role: 'admin' | 'client' | 'chauffeur';
}

export interface AuthResponse {
    token: string;
    user: User;
}

const login = async (email: string, mot_de_passe: string): Promise<User> => {
    const response = await axios.post<AuthResponse>(`${API_URL}/login`, {
        email,
        mot_de_passe
    });

    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
    }

    return response.data.user;
};

const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

const getCurrentUser = (): User | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) return JSON.parse(userStr);
    return null;
};

const authService = {
    login,
    logout,
    getCurrentUser
};

export default authService;
