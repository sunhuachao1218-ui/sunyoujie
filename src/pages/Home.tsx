import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import DeleteModal from '../components/DeleteModal';
import { usePostStore } from '../store';
import type { Post } from '../types';

interface GeoLocation {
  lat: number;
  lng: number;
}

export default function Home() {
  const { posts, initializePosts, user, logout, initializeUser } = usePostStore();
  const [deletePost, setDeletePost] = useState<Post | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [userLocation, setUserLocation] = useState<GeoLocation | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [postDistances, setPostDistances] = useState<Record<string, number>>({});

  useEffect(() => {
    initializePosts();
    initializeUser();
  }, [initializePosts, initializeUser]);

  // 当用户位置改变时，计算所有帖子的距离
  useEffect(() => {
    const calculateAllDistances = async () => {
      if (!userLocation) return;
      
      const distances: Record<string, number> = {};
      for (const post of posts) {
        const coords = await geocodeAddress(post.location);
        if (coords) {
          distances[post.id] = calculateDistance(userLocation, coords);
        }
      }
      setPostDistances(distances);
    };

    calculateAllDistances();
  }, [userLocation, posts]);

  const handleDeleteSuccess = () => {
    setDeletePost(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // 获取用户位置
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('您的浏览器不支持地理位置功能');
      return;
    }

    setIsLoadingLocation(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const location: GeoLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(location);
        setIsLoadingLocation(false);
      },
      (error) => {
        setLocationError('无法获取您的位置，请开启定位权限');
        setIsLoadingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  };

  // 地理编码：将地址转换为坐标
  const geocodeAddress = async (address: string): Promise<GeoLocation | null> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address + ', 中国')}&limit=1`
      );
      const data = await response.json();
      if (data && data.length > 0) {
        return {
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon)
        };
      }
    } catch (error) {
      console.error('地理编码失败:', error);
    }
    return null;
  };

  // 计算两点之间的距离（单位：公里）
  const calculateDistance = (loc1: GeoLocation, loc2: GeoLocation): number => {
    const R = 6371; // 地球半径（公里）
    const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
    const dLng = (loc2.lng - loc1.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // 排序后的帖子列表
  const sortedPosts = [...posts].sort((a, b) => {
    if (userLocation && postDistances[a.id] !== undefined && postDistances[b.id] !== undefined) {
      // 如果有用户位置和距离数据，按距离排序
      return postDistances[a.id] - postDistances[b.id];
    } else {
      // 默认按丢失时间排序
      const timeA = new Date(`${a.date}T${a.time}`).getTime();
      const timeB = new Date(`${b.date}T${b.time}`).getTime();
      return timeB - timeA;
    }
  });

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4 max-w-lg mx-auto">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <span className="font-semibold text-gray-900">寻宠启示</span>
          </div>
          {user ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">{user.username}</span>
              </div>
              <button
                onClick={logout}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                退出
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              <span>登录</span>
            </Link>
          )}
        </div>
      </div>
      
      <div className="bg-gradient-to-b from-white to-gray-50 border-b border-gray-100 py-12 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 bg-black text-white rounded-lg flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">寻宠启示</h1>
          <p className="text-gray-500 mb-4">帮宠物回家，传递温暖</p>
          
          {/* 位置定位按钮 */}
          <button
            onClick={getUserLocation}
            disabled={isLoadingLocation}
            className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              userLocation 
                ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            } ${isLoadingLocation ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoadingLocation ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>定位中...</span>
              </>
            ) : userLocation ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>已定位，按距离排序</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>按距离排序</span>
              </>
            )}
          </button>
          
          {locationError && (
            <p className="text-xs text-red-500 mt-2">{locationError}</p>
          )}
        </div>
      </div>
      
      {showSuccess && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>已删除寻宠启事，恭喜找到宠物！</span>
        </div>
      )}
      
      <div className="px-4 py-8">
        {userLocation && Object.keys(postDistances).length > 0 && (
          <div className="max-w-lg mx-auto mb-4 text-center">
            <p className="text-sm text-gray-500">
              距离最近的帖子：{Math.min(...Object.values(postDistances)).toFixed(1)} 公里
            </p>
          </div>
        )}
        <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
          {sortedPosts.map((post) => (
            <PostCard 
              key={post.id} 
              post={post} 
              onDeleteClick={() => setDeletePost(post)}
              distance={postDistances[post.id]}
            />
          ))}
        </div>
        
        {sortedPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-gray-500">暂无寻宠启示</p>
            <p className="text-sm text-gray-400 mt-1">点击下方按钮发布第一个</p>
          </div>
        )}
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent -mt-px"></div>
          <Link
            to="/create"
            className="block w-full bg-black text-white py-4 rounded-lg text-center font-medium text-base tracking-wide hover:bg-gray-800 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gray-200"
          >
            <span className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              发布寻宠启示
            </span>
          </Link>
        </div>
      </div>
      
      {deletePost && (
        <DeleteModal
          postId={deletePost.id}
          petName={deletePost.petName}
          onClose={() => setDeletePost(null)}
          onSuccess={handleDeleteSuccess}
        />
      )}
    </div>
  );
}
