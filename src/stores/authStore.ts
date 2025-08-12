import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 用户信息类型定义
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  roles: string[];
}

// 认证状态接口
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (username: string, email: string, password: string) => Promise<boolean>;
}

// 创建认证状态存储
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      // 登录方法
      login: async (username: string, password: string) => {
        try {
          // 模拟API请求
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // 实际项目中应该替换为真实的API调用
          if (username === 'admin' && password === 'admin') {
            const userData = {
              id: '1',
              username: 'admin',
              email: 'admin@example.com',
              roles: ['admin']
            };
            const token = 'mock-jwt-token';
            
            set({
              user: userData,
              token,
              isAuthenticated: true
            });
            
            return true;
          }
          
          return false;
        } catch (error) {
          console.error('Login error:', error);
          return false;
        }
      },
      
      // 登出方法
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
      },
      
      // 注册方法
      register: async (username: string, email: string, password: string) => {
        try {
          // 模拟API请求
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // 实际项目中应该替换为真实的API调用
          set({
            user: {
              id: '2',
              username,
              email,
              roles: ['user']
            },
            token: 'mock-jwt-token',
            isAuthenticated: true
          });
          
          return true;
        } catch (error) {
          console.error('Registration error:', error);
          return false;
        }
      }
    }),
    {
      name: 'auth-storage', // 存储的键名
    }
  )
);
