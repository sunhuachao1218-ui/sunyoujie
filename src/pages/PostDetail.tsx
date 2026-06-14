import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePostStore } from '../store';
import ReportModal from '../components/ReportModal';

const calculateTimeDiff = (dateStr: string, timeStr: string) => {
  const lostTime = new Date(`${dateStr}T${timeStr}`);
  const now = new Date();
  const diffMs = now.getTime() - lostTime.getTime();
  
  if (diffMs < 0) return '尚未丢失';
  
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);
  
  if (diffYears > 0) {
    return `${diffYears}年${diffDays % 365}天`;
  } else if (diffMonths > 0) {
    return `${diffMonths}个月${diffDays % 30}天`;
  } else if (diffDays > 0) {
    return `${diffDays}天${diffHours % 24}小时`;
  } else if (diffHours > 0) {
    return `${diffHours}小时${diffMinutes % 60}分钟`;
  } else {
    return `${diffMinutes}分钟`;
  }
};

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const { getPost, initializePosts, posts } = usePostStore();
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    if (posts.length === 0) {
      initializePosts();
    }
  }, [initializePosts, posts.length]);

  const post = id ? getPost(id) : undefined;

  const timeDiff = useMemo(() => {
    if (!post) return '';
    return calculateTimeDiff(post.date, post.time);
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <p className="text-gray-500 mb-4">帖子不存在</p>
          <Link to="/" className="text-black font-medium inline-flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-8">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center px-4 py-4 max-w-lg mx-auto">
          <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="flex-1 text-center text-base font-medium text-gray-900 tracking-wide">寻宠详情</h1>
          <button
            onClick={() => setShowReportModal(true)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-6m0 0l3-3-3-3m0 6h.01M21 21v-6m0 0l-3-3 3-3m0 6h.01M12 12h.01" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="relative">
        <img
          src={post.image}
          alt={post.petName}
          className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-black/90 text-white px-5 py-2.5 text-sm font-medium inline-block">
            {post.reward}
          </div>
        </div>
      </div>
      
      <div className="px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-xl p-7 border border-gray-200 shadow-sm max-w-lg mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
            {post.petName}
          </h2>
          
          <div className="mb-7 p-5 bg-gray-50 rounded-lg border border-gray-100">
            <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">已丢失</p>
            <p className="text-2xl font-bold text-gray-900">{timeDiff}</p>
          </div>
          
          <div className="space-y-5">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">丢失地点</p>
                <p className="text-gray-900 font-medium">{post.location}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">丢失时间</p>
                <p className="text-gray-900 font-medium">{post.date} {post.time}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">联系方式</p>
                <p className="text-gray-900 font-medium">{post.contact}</p>
              </div>
            </div>
          </div>
          
          {post.description && (
            <div className="mt-7 pt-7 border-t border-gray-100">
              <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">详细描述</p>
              <p className="text-gray-700 leading-relaxed">{post.description}</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="px-4 mt-8">
        <a
          href={`tel:${post.contact}`}
          className="block w-full bg-black text-white py-4 rounded-lg text-center font-medium text-base tracking-wide hover:bg-gray-800 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gray-200 max-w-lg mx-auto"
        >
          <span className="flex items-center justify-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            立即联系
          </span>
        </a>
      </div>
      
      {showReportModal && id && (
        <ReportModal
          postId={id}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </div>
  );
}
