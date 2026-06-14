import { Link } from 'react-router-dom';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onDeleteClick?: () => void;
  distance?: number;
}

export default function PostCard({ post, onDeleteClick, distance }: PostCardProps) {
  return (
    <div className="relative group">
      <Link to={`/post/${post.id}`} className="block">
        <div className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-gray-400 transition-all duration-300 hover:shadow-md">
          <div className="relative h-40 overflow-hidden">
            <img
              src={post.image}
              alt={post.petName}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-3 left-3 right-3">
              <div className="flex items-end justify-between">
                <div className="bg-black/90 text-white px-3 py-1.5 text-xs font-medium">
                  {post.petName}
                </div>
                <div className="bg-white/95 text-gray-900 px-3 py-1.5 text-xs font-bold">
                  {post.reward}
                </div>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center text-gray-600 text-xs mb-2">
              <svg className="w-3.5 h-3.5 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">{post.location}</span>
            </div>
            <div className="flex items-center text-gray-400 text-xs mb-2">
              <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {post.date} {post.time}
            </div>
            {distance !== undefined && (
              <div className="flex items-center text-green-600 text-xs font-medium">
                <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                距离 {distance.toFixed(1)} 公里
              </div>
            )}
          </div>
        </div>
      </Link>
      
      {onDeleteClick && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDeleteClick();
          }}
          className="absolute top-2 right-2 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-200 opacity-0 group-hover:opacity-100"
          title="找到宠物了，删除启事"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
