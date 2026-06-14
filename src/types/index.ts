export interface Post {
  id: string;
  petName: string;
  reward: string;
  location: string;
  date: string;
  time: string;
  image: string;
  contact: string;
  description?: string;
  createdAt: string;
  userId?: string;
  password?: string;
}

export interface User {
  id: string;
  username: string;
  phone: string;
  createdAt: string;
}

export interface Report {
  id: string;
  postId: string;
  userId?: string;
  reason: string;
  description: string;
  createdAt: string;
  status: 'pending' | 'resolved' | 'rejected';
}
