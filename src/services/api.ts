import AsyncStorage from '@react-native-async-storage/async-storage';
import { PhoneUtils } from './phone-utils';

export const API_BASE_URL = 'https://api.bebeteho.com/api';
const TOKEN_KEY = 'bebeteho_jwt_token';
const USER_KEY = 'bebeteho_user_data';

export interface UserProfile {
  id: string;
  phone: string;
  full_name: string;
  role: 'customer' | 'provider' | 'agency_owner' | 'admin';
  email?: string;
  neighborhood?: string;
  gender?: string;
  avatar_url?: string;
}

export interface AuthResponse {
  token?: string;
  user?: UserProfile;
  message?: string;
  error?: string;
}

class ApiService {
  private token: string | null = null;

  async init() {
    try {
      this.token = await AsyncStorage.getItem(TOKEN_KEY);
    } catch {
      this.token = null;
    }
  }

  async setToken(token: string) {
    this.token = token;
    await AsyncStorage.setItem(TOKEN_KEY, token);
  }

  async getToken(): Promise<string | null> {
    if (!this.token) {
      this.token = await AsyncStorage.getItem(TOKEN_KEY);
    }
    return this.token;
  }

  async clearSession() {
    this.token = null;
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
  }

  async saveUser(user: UserProfile) {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  async getStoredUser(): Promise<UserProfile | null> {
    try {
      const data = await AsyncStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  private async request<T = any>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'GET',
    body?: any
  ): Promise<T> {
    const token = await this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const errorMsg = data.error || data.message || `Request failed with status ${res.status}`;
      throw new Error(errorMsg);
    }

    return data;
  }

  /**
   * Request AfroMessage SMS OTP for Ethiopian phone number
   */
  async requestOtp(phone: string): Promise<{ message: string }> {
    const e164 = PhoneUtils.toE164(phone);
    return this.request('/auth/request-otp', 'POST', { phone: e164 });
  }

  /**
   * Resend AfroMessage SMS OTP
   */
  async resendOtp(phone: string): Promise<{ message: string }> {
    const e164 = PhoneUtils.toE164(phone);
    try {
      return await this.request('/auth/resend-otp', 'POST', { phone: e164 });
    } catch {
      // Fallback to standard request-otp
      return this.request('/auth/request-otp', 'POST', { phone: e164 });
    }
  }

  /**
   * Verify AfroMessage SMS OTP
   */
  async verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
    const e164 = PhoneUtils.toE164(phone);
    const result = await this.request<AuthResponse>('/auth/verify-otp', 'POST', {
      phone: e164,
      otp: otp.trim(),
    });

    if (result.token) {
      await this.setToken(result.token);
    }
    if (result.user) {
      await this.saveUser(result.user);
    }

    return result;
  }

  /**
   * Register customer profile
   */
  async registerCustomer(params: {
    phone: string;
    fullName: string;
    email?: string;
    neighborhood?: string;
    gender?: string;
  }): Promise<AuthResponse> {
    const e164 = PhoneUtils.toE164(params.phone);
    const result = await this.request<AuthResponse>('/auth/register', 'POST', {
      phone: e164,
      full_name: params.fullName.trim(),
      ...(params.email ? { email: params.email.trim() } : {}),
      ...(params.neighborhood ? { neighborhood: params.neighborhood.trim() } : {}),
      ...(params.gender ? { gender: params.gender } : {}),
    });

    if (result.token) {
      await this.setToken(result.token);
    }
    if (result.user) {
      await this.saveUser(result.user);
    }

    return result;
  }

  /**
   * Fetch current authenticated user
   */
  async getMe(): Promise<UserProfile> {
    const res = await this.request<{ user: UserProfile }>('/auth/me', 'GET');
    if (res.user) {
      await this.saveUser(res.user);
    }
    return res.user;
  }
}

export const api = new ApiService();
