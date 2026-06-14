import { create } from 'zustand';
import { Post, User, Report } from '../types';

interface Store {
  posts: Post[];
  user: User | null;
  reports: Report[];
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'userId'>) => void;
  getPost: (id: string) => Post | undefined;
  deletePost: (id: string, password: string) => boolean;
  initializePosts: () => void;
  login: (phone: string, username: string) => void;
  logout: () => void;
  initializeUser: () => void;
  addReport: (report: Omit<Report, 'id' | 'createdAt' | 'status'>) => void;
  initializeReports: () => void;
}

const STORAGE_KEY = 'petfinder_posts';
const USER_STORAGE_KEY = 'petfinder_user';
const REPORTS_STORAGE_KEY = 'petfinder_reports';

const samplePosts: Post[] = [
  {
    id: '1',
    petName: '小白',
    reward: '500元',
    location: '朝阳区望京SOHO',
    date: '2025-05-25',
    time: '14:30',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54c?w=400&h=300&fit=crop',
    contact: '13800138000',
    description: '小白是一只白色的小狗，很乖，脖子上有蓝色项圈，如有看到请联系，必有重谢！',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    petName: '咪咪',
    reward: '800元',
    location: '海淀区中关村',
    date: '2025-05-26',
    time: '09:15',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
    contact: '13900139000',
    description: '三花猫，3岁，温顺亲人',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    petName: '旺财',
    reward: '1000元',
    location: '西城区西单',
    date: '2025-05-24',
    time: '18:45',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=300&fit=crop',
    contact: '13700137000',
    description: '金毛犬，黄色毛发，体型较大',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    petName: '豆豆',
    reward: '300元',
    location: '东城区王府井',
    date: '2025-05-23',
    time: '11:20',
    image: 'https://images.unsplash.com/photo-1573865526739-10653f12f9e7?w=400&h=300&fit=crop',
    contact: '13600136000',
    description: '泰迪犬，棕色卷毛',
    createdAt: new Date().toISOString(),
  },
];

export const usePostStore = create<Store>((set, get) => ({
  posts: [],
  user: null,
  reports: [],
  
  initializePosts: () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        set({ posts: JSON.parse(saved) });
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(samplePosts));
        set({ posts: samplePosts });
      }
    } catch (error) {
      console.error('Failed to initialize posts:', error);
      set({ posts: samplePosts });
    }
  },
  
  addPost: (post) => {
    const { user } = get();
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      userId: user?.id,
    };
    set((state) => {
      const updatedPosts = [newPost, ...state.posts];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
      return { posts: updatedPosts };
    });
  },
  
  getPost: (id) => {
    return get().posts.find((post) => post.id === id);
  },
  
  deletePost: (id, password) => {
    const post = get().posts.find((p) => p.id === id);
    if (!post) return false;
    if (post.password !== password) return false;
    
    set((state) => {
      const updatedPosts = state.posts.filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
      return { posts: updatedPosts };
    });
    return true;
  },
  
  login: (phone: string, username: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      phone,
      username,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
    set({ user: newUser });
  },
  
  logout: () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    set({ user: null });
  },
  
  initializeUser: () => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      if (saved) {
        set({ user: JSON.parse(saved) });
      }
    } catch (error) {
      console.error('Failed to initialize user:', error);
    }
  },
  
  addReport: (report) => {
    const { user } = get();
    const newReport: Report = {
      ...report,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      userId: user?.id,
    };
    set((state) => {
      const updatedReports = [newReport, ...state.reports];
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(updatedReports));
      return { reports: updatedReports };
    });
  },
  
  initializeReports: () => {
    try {
      const saved = localStorage.getItem(REPORTS_STORAGE_KEY);
      if (saved) {
        set({ reports: JSON.parse(saved) });
      }
    } catch (error) {
      console.error('Failed to initialize reports:', error);
    }
  },
}));
