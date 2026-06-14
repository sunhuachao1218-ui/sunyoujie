import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usePostStore } from '../store';

export default function Login() {
  const navigate = useNavigate();
  const { login } = usePostStore();
  
  const [formData, setFormData] = useState({
    phone: '',
    username: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.phone || !formData.username) {
      alert('请填写完整信息！');
      return;
    }
    
    login(formData.phone, formData.username);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center px-4 py-4 max-w-lg mx-auto">
          <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="flex-1 text-center text-base font-medium text-gray-900 tracking-wide">登录</h1>
          <div className="w-6"></div>
        </div>
      </div>
      
      <div className="px-4 py-8 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-black text-white rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">欢迎回来</h2>
          <p className="text-gray-500">登录以发布和管理您的寻宠启事</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">手机号 *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="请输入手机号"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">昵称 *</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="请输入您的昵称"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
                />
              </div>
            </div>
          </div>
          
          <div className="pt-4 pb-8">
            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-lg font-medium text-base tracking-wide hover:bg-gray-800 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gray-200"
            >
              <span className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                登录
              </span>
            </button>
          </div>
        </form>
        
        <div className="text-center text-sm text-gray-500">
          温馨提示：无需注册，直接登录即可使用
        </div>
      </div>
    </div>
  );
}
