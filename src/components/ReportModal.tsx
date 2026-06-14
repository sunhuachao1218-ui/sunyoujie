import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePostStore } from '../store';

interface ReportModalProps {
  postId: string;
  onClose: () => void;
}

export default function ReportModal({ postId, onClose }: ReportModalProps) {
  const navigate = useNavigate();
  const { user, addReport } = usePostStore();
  
  const [formData, setFormData] = useState({
    reason: '',
    description: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      alert('请先登录！');
      onClose();
      navigate('/login');
      return;
    }
    
    if (!formData.reason) {
      alert('请选择举报原因！');
      return;
    }
    
    addReport({
      postId,
      reason: formData.reason,
      description: formData.description,
    });
    
    alert('举报提交成功，我们会尽快处理！');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-t-xl sm:rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">举报帖子</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="px-4 py-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">举报原因 *</label>
            <select
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white transition-all"
            >
              <option value="">请选择举报原因</option>
              <option value="spam">虚假信息/广告</option>
              <option value="inappropriate">不当内容</option>
              <option value="stolen">疑似被盗宠物</option>
              <option value="duplicate">重复发布</option>
              <option value="other">其他</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">详细描述</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="请详细描述您的举报原因..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none resize-none bg-white transition-all"
            />
          </div>
          
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-lg font-medium text-base tracking-wide hover:bg-gray-800 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gray-200"
            >
              提交举报
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full mt-3 py-4 rounded-lg font-medium text-base text-gray-600 hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
