import { Link, useLocation } from 'react-router-dom';
import { useMemo } from 'react';

export default function PostSuccess() {
  const location = useLocation();
  const postInfo = location.state as { location?: string; date?: string; time?: string; petName?: string };

  // 根据丢失时间和地点生成智能寻宠指南
  const guide = useMemo(() => {
    const tips: Array<{ title: string; content: string; priority: 'high' | 'medium' | 'low' }> = [];
    
    // 分析丢失时间
    const lostTime = postInfo?.date && postInfo?.time 
      ? new Date(`${postInfo.date}T${postInfo.time}`) 
      : null;
    const now = new Date();
    const hoursAgo = lostTime 
      ? Math.floor((now.getTime() - lostTime.getTime()) / (1000 * 60 * 60))
      : null;

    // 分析丢失地点类型
    const locationText = postInfo?.location || '';
    const isIndoor = /家|室内|楼|电梯|房间|卧室|客厅/.test(locationText);
    const isPark = /公园|绿地|花园|广场/.test(locationText);
    const isStreet = /街|路|道|商场|超市|店铺/.test(locationText);
    const isResidential = /小区|社区|公寓|写字楼|园区/.test(locationText);

    // 根据时间优先级建议
    if (hoursAgo !== null && hoursAgo < 1) {
      tips.push({
        title: '黄金1小时，立即行动',
        content: `${postInfo?.petName || '您的宠物'}刚刚走失，现在是最关键的寻找时机！请在丢失地点立即展开搜索，不要离开太远。`,
        priority: 'high'
      });
    } else if (hoursAgo !== null && hoursAgo < 6) {
      tips.push({
        title: '6小时内，扩大搜索范围',
        content: `走失时间已经过去${hoursAgo}小时，${postInfo?.petName || '宠物'}可能已经移动到附近区域。请扩大搜索范围，重点检查角落和隐蔽处。`,
        priority: 'high'
      });
    } else if (hoursAgo !== null && hoursAgo < 24) {
      tips.push({
        title: '24小时内，保持搜索力度',
        content: `走失已经超过${hoursAgo}小时，${postInfo?.petName || '宠物'}可能会因为饥饿或寻找主人而移动。请持续搜索并联系附近的收容机构。`,
        priority: 'high'
      });
    } else if (hoursAgo !== null) {
      tips.push({
        title: '持续寻找，不要放弃',
        content: `走失已经超过1天，${postInfo?.petName || '宠物'}可能已经移动到更远的地方。请持续在社交媒体扩散信息，并联系所有可能的收容点。`,
        priority: 'medium'
      });
    }

    // 根据地点类型的专项建议
    if (isIndoor) {
      tips.push({
        title: '室内丢失 - 彻底搜索',
        content: '丢失地点似乎在室内。请仔细检查：家具底下、衣柜深处、窗帘背后、洗衣机内、地下室、阁楼、车库等所有可能藏身的地方。宠物受到惊吓时可能会躲在最意想不到的角落。',
        priority: 'high'
      });
    }

    if (isPark) {
      tips.push({
        title: '公园丢失 - 搜索隐蔽处',
        content: '公园环境复杂，宠物容易躲藏在草丛、灌木丛、树下、假山背后等处。建议带上宠物喜欢的零食和玩具，用熟悉的声音呼唤。早晨和傍晚是搜索的最佳时段。',
        priority: 'high'
      });
    }

    if (isStreet) {
      tips.push({
        title: '街头丢失 - 联系保安和商户',
        content: '在街道或商场附近丢失时，请立即联系附近的保安、物业和商户。查看周边监控摄像头，确认宠物的移动方向。留下照片和联系方式。',
        priority: 'high'
      });
    }

    if (isResidential) {
      tips.push({
        title: '小区丢失 - 多方联系',
        content: '在小区内丢失时，请联系物业保安、邻居、清洁工等。请邻居帮忙留意楼道、地下车库、垃圾房等区域。宠物的嗅觉很灵敏，可能还在小区内徘徊。',
        priority: 'high'
      });
    }

    // 通用建议
    tips.push({
      title: '留下熟悉的气味',
      content: `在${postInfo?.location || '丢失地点'}留下${postInfo?.petName || '宠物'}喜欢的玩具、窝或主人的衣物。熟悉的味道可能吸引它回到原地等待。`,
      priority: 'medium'
    });

    tips.push({
      title: '夜间搜索同样重要',
      content: '许多宠物在白天受到惊吓会躲藏起来，夜间更安静时会出来觅食。请带上手电筒和零食，在夜间再次搜索附近区域。',
      priority: 'medium'
    });

    tips.push({
      title: '社交媒体扩散',
      content: '将寻宠信息发布到本地宠物群、社区群、朋友圈、微博、小红书等平台。附上清晰的照片、丢失地点和联系方式。',
      priority: 'medium'
    });

    tips.push({
      title: '联系收容机构和兽医',
      content: '联系附近的宠物收容所、救助站、宠物医院，留下联系方式和宠物照片。好心人捡到宠物通常会送到这些地方。',
      priority: 'medium'
    });

    return tips;
  }, [postInfo]);

  // 排序：按优先级排序
  const sortedTips = [...guide].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="min-h-screen bg-white pb-8">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center px-4 py-4 max-w-lg mx-auto">
          <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="flex-1 text-center text-base font-medium text-gray-900 tracking-wide">发布成功</h1>
          <div className="w-6"></div>
        </div>
      </div>
      
      <div className="px-4 py-10">
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">寻宠启示已发布</h2>
          <p className="text-gray-500">希望您能早日找回爱宠</p>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-10 max-w-lg mx-auto">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center mr-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">智能寻宠指南</h3>
              {postInfo?.petName && (
                <p className="text-sm text-gray-500 mt-1">针对 {postInfo.petName} 的个性化建议</p>
              )}
            </div>
          </div>
          
          {postInfo?.location && (
            <div className="bg-white rounded-lg p-3 mb-6 border border-gray-200">
              <div className="flex items-center text-sm">
                <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-600">丢失地点：</span>
                <span className="font-medium text-gray-900 ml-1">{postInfo.location}</span>
              </div>
            </div>
          )}
          
          <div className="space-y-5">
            {sortedTips.map((tip, index) => (
              <div 
                key={index} 
                className={`flex items-start p-4 rounded-lg border ${
                  tip.priority === 'high' 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-white border-gray-200'
                }`}
              >
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold ${
                    tip.priority === 'high' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-black text-white'
                  }`}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1.5">{tip.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{tip.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <Link
          to="/"
          className="block w-full bg-black text-white py-4 rounded-lg text-center font-medium text-base tracking-wide hover:bg-gray-800 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gray-200 max-w-lg mx-auto"
        >
          <span className="flex items-center justify-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回首页
          </span>
        </Link>
      </div>
    </div>
  );
}
