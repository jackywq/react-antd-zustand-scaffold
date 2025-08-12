import { create } from 'zustand';
import { User } from './authStore';

// 用户管理状态接口
interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  addUser: (user: Omit<User, 'id'>) => Promise<void>;
  updateUser: (id: string, userData: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
}

// 模拟用户数据
const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    roles: ['admin']
  },
  {
    id: '2',
    username: 'user1',
    email: 'user1@example.com',
    roles: ['user']
  },
  {
    id: '3',
    username: 'user2',
    email: 'user2@example.com',
    roles: ['user']
  }
];

// 创建用户状态存储
export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,
  error: null,
  
  // 获取用户列表
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 实际项目中应该替换为真实的API调用
      set({ users: mockUsers, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch users',
        loading: false 
      });
    }
  },
  
  // 添加用户
  addUser: async (userData) => {
    set({ loading: true, error: null });
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 实际项目中应该替换为真实的API调用
      const newUser = {
        ...userData,
        id: Date.now().toString()
      };
      
      set({ 
        users: [...get().users, newUser],
        loading: false 
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to add user',
        loading: false 
      });
    }
  },
  
  // 更新用户
  updateUser: async (id, userData) => {
    set({ loading: true, error: null });
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 实际项目中应该替换为真实的API调用
      set({
        users: get().users.map(user => 
          user.id === id ? { ...user, ...userData } : user
        ),
        loading: false
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update user',
        loading: false 
      });
    }
  },
  
  // 删除用户
  deleteUser: async (id) => {
    set({ loading: true, error: null });
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 实际项目中应该替换为真实的API调用
      set({
        users: get().users.filter(user => user.id !== id),
        loading: false
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to delete user',
        loading: false 
      });
    }
  }
}));
