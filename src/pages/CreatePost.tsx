import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usePostStore } from '../store';

export default function CreatePost() {
  const navigate = useNavigate();
  const { addPost } = usePostStore();
  
  const [formData, setFormData] = useState({
    petName: '',
    reward: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    image: '',
    contact: '',
    description: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.petName || !formData.reward || !formData.location || !formData.contact || !formData.image || !formData.password) {
      alert('请填写完整信息，包括宠物照片链接和删除密码！');
      return;
    }
    
    addPost(formData);
    navigate('/success', { state: { location: formData.location, date: formData.date, time: formData.time, petName: formData.petName } });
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
          <h1 className="flex-1 text-center text-base font-medium text-gray-900 tracking-wide">发布寻宠启示</h1>
          <div className="w-6"></div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="px-4 py-8 space-y-5 max-w-lg mx-auto">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-5">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center mr-3 text-sm font-bold">
              1
            </div>
            <h2 className="text-sm font-medium text-gray-900 tracking-wide uppercase">基本信息</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">宠物名字 *</label>
              <input
                type="text"
                name="petName"
                value={formData.petName}
                onChange={handleChange}
                placeholder="例如：小白"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">报酬金额 *</label>
              <input
                type="text"
                name="reward"
                value={formData.reward}
                onChange={handleChange}
                placeholder="例如：500元"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">丢失地点 *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="例如：朝阳区望京SOHO"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">丢失日期</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">丢失时间</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-5">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center mr-3 text-sm font-bold">
              2
            </div>
            <h2 className="text-sm font-medium text-gray-900 tracking-wide uppercase">联系方式</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">电话/微信 *</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="请输入您的联系方式"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
            />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-5">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center mr-3 text-sm font-bold">
              3
            </div>
            <h2 className="text-sm font-medium text-gray-900 tracking-wide uppercase">宠物照片 *</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">照片 URL 链接</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="请输入宠物照片的图片链接"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
              />
              <p className="text-xs text-gray-500 mt-2">
                示例：https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&amp;h=300&amp;fit=crop
              </p>
            </div>
            {formData.image && (
              <div className="relative rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={formData.image}
                  alt="预览"
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  图片预览
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-5">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center mr-3 text-sm font-bold">
              4
            </div>
            <h2 className="text-sm font-medium text-gray-900 tracking-wide uppercase">详细描述</h2>
          </div>
          <div>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="请描述宠物的特征，如毛色、体型、项圈等..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none resize-none bg-white transition-all"
            />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-5">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center mr-3 text-sm font-bold">
              5
            </div>
            <h2 className="text-sm font-medium text-gray-900 tracking-wide uppercase">删除密码 *</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">找到宠物后删除帖子的密码</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="请设置删除密码"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
            />
            <p className="text-xs text-gray-500 mt-2">
              找到宠物后，在首页点击删除按钮并输入此密码即可删除帖子
            </p>
          </div>
        </div>
        
        <div className="pt-4 pb-8">
          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-lg font-medium text-base tracking-wide hover:bg-gray-800 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gray-200"
          >
            <span className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              发布寻宠启示
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
