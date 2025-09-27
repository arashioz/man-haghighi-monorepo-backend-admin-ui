import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Layout from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';
import { generalAPI } from '../lib/api';
import {
  UsersIcon,
  AcademicCapIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CogIcon,
  ChartBarIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  SparklesIcon,
  FireIcon,
  StarIcon,
  HeartIcon,
} from '@heroicons/react/24/outline';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<any>;
  color: string;
  trend?: string;
  trendType?: 'up' | 'down';
}

const StatsCard = ({ title, value, icon: Icon, color, trend, trendType = 'up' }: StatsCardProps) => (
  <div className="group relative rounded-xl bg-white border border-gray-200/60 hover:border-gray-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
    <div className="p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="p-2 rounded-lg bg-gray-50 group-hover:bg-gray-100 transition-colors duration-300">
          <Icon className="h-5 w-5 text-gray-600" style={{ color: color }} />
        </div>
        {trend && (
          <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${trendType === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            <ArrowTrendingUpIcon className={`h-3 w-3 mr-1 ${trendType === 'down' ? 'rotate-180' : ''}`} />
            {trend}
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

const QuickActions = () => {
  const actions = [
    { title: 'مدیریت کاربران', icon: UsersIcon, color: '#6366f1', href: '/admin/users', count: '1,247' },
    { title: 'مدیریت دوره‌ها', icon: AcademicCapIcon, color: '#10b981', href: '/admin/courses', count: '45' },
    { title: 'مدیریت مقالات', icon: DocumentTextIcon, color: '#f59e0b', href: '/admin/articles', count: '120' },
    { title: 'مدیریت نظرات', icon: ChatBubbleLeftRightIcon, color: '#8b5cf6', href: '/admin/comments', count: '890' },
    { title: 'تیکت‌های پشتیبانی', icon: ExclamationTriangleIcon, color: '#f43f5e', href: '/admin/tickets', count: '12' },
    { title: 'آمار و گزارشات', icon: ChartBarIcon, color: '#64748b', href: '/admin/analytics', count: 'Live' },
    { title: 'مدیریت پرداخت‌ها', icon: CreditCardIcon, color: '#059669', href: '/admin/payments', count: '2,340' },
    { title: 'تنظیمات سیستم', icon: CogIcon, color: '#64748b', href: '/admin/settings', count: 'Config' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200/60 shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">دسترسی سریع</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((action, index) => (
            <a
              key={index}
              href={action.href}
              className="group flex items-center p-4 rounded-lg border border-gray-200/60 hover:border-gray-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-200">
                <action.icon className="h-5 w-5 text-gray-600" style={{ color: action.color }} />
              </div>
              <div className="flex-1 mr-3">
                <p className="text-sm font-medium text-gray-900 group-hover:text-gray-700 transition-colors duration-200">
                  {action.title}
                </p>
                <p className="text-xs text-gray-500">{action.count} مورد</p>
              </div>
              <div className="text-gray-400 group-hover:text-gray-600 transition-colors duration-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

const RecentActivity = () => {
  const { data: activities, isLoading } = useQuery(['recent-activities'], async () => {
    // Mock data - replace with actual API call
    return [
      { id: 1, user: 'احمد محمدی', action: 'دوره React پیشرفته خریداری کرد', time: '2 دقیقه پیش', type: 'payment', amount: '۲,۵۰۰,۰۰۰ تومان' },
      { id: 2, user: 'فاطمه احمدی', action: 'نظر جدید روی مقاله ثبت کرد', time: '15 دقیقه پیش', type: 'comment', course: 'JavaScript' },
      { id: 3, user: 'علی رضایی', action: 'تیکت پشتیبانی ایجاد کرد', time: '1 ساعت پیش', type: 'ticket', priority: 'بالا' },
      { id: 4, user: 'زهرا کریمی', action: 'در آزمون نهایی شرکت کرد', time: '2 ساعت پیش', type: 'exam', score: '95%' },
      { id: 5, user: 'محمد حسینی', action: 'مقاله جدید منتشر کرد', time: '3 ساعت پیش', type: 'article', title: 'آموزش TypeScript' },
      { id: 6, user: 'سارا نوری', action: 'حساب کاربری ایجاد کرد', time: '4 ساعت پیش', type: 'user', plan: 'رایگان' },
    ];
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'payment':
        return <CreditCardIcon className="h-6 w-6 text-emerald-500" />;
      case 'comment':
        return <ChatBubbleLeftRightIcon className="h-6 w-6 text-blue-500" />;
      case 'ticket':
        return <ExclamationTriangleIcon className="h-6 w-6 text-amber-500" />;
      case 'exam':
        return <CheckCircleIcon className="h-6 w-6 text-purple-500" />;
      case 'article':
        return <DocumentTextIcon className="h-6 w-6 text-orange-500" />;
      case 'user':
        return <UsersIcon className="h-6 w-6 text-pink-500" />;
      default:
        return <ClockIcon className="h-6 w-6 text-gray-500" />;
    }
  };

  const getActivityGradient = (type: string) => {
    switch (type) {
      case 'payment':
        return 'from-emerald-100 to-teal-100';
      case 'comment':
        return 'from-blue-100 to-indigo-100';
      case 'ticket':
        return 'from-amber-100 to-yellow-100';
      case 'exam':
        return 'from-purple-100 to-violet-100';
      case 'article':
        return 'from-orange-100 to-red-100';
      case 'user':
        return 'from-pink-100 to-rose-100';
      default:
        return 'from-gray-100 to-slate-100';
    }
  };

  if (isLoading) {
    return (
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-emerald-50 to-teal-50 border border-emerald-200/50 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 via-teal-400/5 to-cyan-400/5"></div>
        <div className="relative p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gradient-to-r from-emerald-200 to-teal-200 rounded w-1/3 mb-8 animate-pulse"></div>
            <div className="space-y-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-200 to-teal-200 rounded-2xl animate-pulse"></div>
                  <div className="flex-1">
                    <div className="h-5 bg-gradient-to-r from-amber-200 to-orange-200 rounded w-3/4 mb-3 animate-pulse"></div>
                    <div className="h-4 bg-gradient-to-r from-rose-200 to-pink-200 rounded w-1/2 animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-emerald-50 to-teal-50 border border-emerald-200/50 shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 via-teal-400/5 to-cyan-400/5"></div>
      <div className="relative p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100">
              <ClockIcon className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">فعالیت‌های اخیر</h3>
          </div>
          <button className="group relative overflow-hidden px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative">مشاهده همه</span>
          </button>
        </div>
        <div className="space-y-5">
          {activities?.map((activity, index) => (
            <div 
              key={activity.id} 
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200/50 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${getActivityGradient(activity.type)} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              <div className="relative p-6">
                <div className="flex items-start space-x-5 space-x-reverse">
                  <div className="flex-shrink-0">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getActivityGradient(activity.type)} flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                      {getActivityIcon(activity.type)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-bold text-gray-800 mb-4 group-hover:text-gray-900 transition-colors duration-300">
                      <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">{activity.user}</span> {activity.action}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-base font-semibold text-gray-500 group-hover:text-gray-600 transition-colors duration-300">{activity.time}</p>
                      <div className="flex items-center space-x-3 space-x-reverse">
                        {activity.amount && (
                          <span className="px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 font-bold text-sm group-hover:scale-105 transition-transform duration-300">
                            {activity.amount}
                          </span>
                        )}
                        {activity.score && (
                          <span className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-violet-100 text-purple-700 font-bold text-sm group-hover:scale-105 transition-transform duration-300">
                            {activity.score}
                          </span>
                        )}
                        {activity.priority && (
                          <span className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-700 font-bold text-sm group-hover:scale-105 transition-transform duration-300">
                            {activity.priority}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SliderManager = () => {
  const [sliders, setSliders] = useState([
    {
      id: 1,
      title: 'به پلتفرم آموزشی ما خوش آمدید',
      subtitle: 'یادگیری آنلاین با بهترین کیفیت',
      imageUrl: '/static/assets/course.jpg',
      buttonText: 'شروع یادگیری',
      buttonUrl: '/courses',
      order: 1,
      active: true,
    },
    {
      id: 2,
      title: 'دوره‌های جدید',
      subtitle: 'آخرین دوره‌های آموزشی ما را کشف کنید',
      imageUrl: '/static/assets/course.jpg',
      buttonText: 'مشاهده دوره‌ها',
      buttonUrl: '/courses',
      order: 2,
      active: true,
    },
    {
      id: 3,
      title: 'مقالات آموزشی',
      subtitle: 'مطالب مفید و کاربردی برای یادگیری',
      imageUrl: '/static/assets/course.jpg',
      buttonText: 'مطالعه مقالات',
      buttonUrl: '/articles',
      order: 3,
      active: false,
    },
  ]);

  const toggleSlider = (id: number) => {
    setSliders(sliders.map(slider => 
      slider.id === id ? { ...slider, active: !slider.active } : slider
    ));
  };

  const moveSlider = (id: number, direction: 'up' | 'down') => {
    const currentIndex = sliders.findIndex(s => s.id === id);
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (newIndex >= 0 && newIndex < sliders.length) {
      const newSliders = [...sliders];
      [newSliders[currentIndex], newSliders[newIndex]] = [newSliders[newIndex], newSliders[currentIndex]];
      setSliders(newSliders);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200/60 shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">مدیریت اسلایدر</h3>
          <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors duration-200">
            افزودن اسلایدر جدید
          </button>
        </div>
        <div className="space-y-4">
          {sliders.map((slider, index) => (
            <div 
              key={slider.id} 
              className={`group rounded-lg border transition-all duration-200 hover:shadow-md ${
                slider.active 
                  ? 'bg-white border-gray-200' 
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="flex flex-col space-y-1">
                      <button
                        onClick={() => moveSlider(slider.id, 'up')}
                        disabled={index === 0}
                        className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                      >
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => moveSlider(slider.id, 'down')}
                        disabled={index === sliders.length - 1}
                        className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                      >
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                    <img
                      src={slider.imageUrl}
                      alt={slider.title}
                      className="w-16 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{slider.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{slider.subtitle}</p>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                          ترتیب: {slider.order}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          slider.active 
                            ? 'bg-emerald-100 text-emerald-700' 
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {slider.active ? 'فعال' : 'غیرفعال'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <button
                      onClick={() => toggleSlider(slider.id)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors duration-200 ${
                        slider.active 
                          ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {slider.active ? 'غیرفعال' : 'فعال'}
                    </button>
                    <button className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
                      <PencilIcon className="h-4 w-4 text-gray-600" />
                    </button>
                    <button className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
                      <TrashIcon className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function DashboardContent() {
  const { data: stats, isLoading, error } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      try {
        const response = await generalAPI.getStats();
        return {
          totalUsers: response.data.usersCount._count || 1250,
          totalCourses: response.data.coursesCount._count || 45,
          totalArticles: response.data.articlesCount._count || 120,
          totalComments: 890,
          totalPayments: 2340,
          totalTickets: 67
        };
      } catch (error) {
        console.error('Error fetching stats:', error);
        // Fallback to mock data if API fails
        return {
          totalUsers: 1250,
          totalCourses: 45,
          totalArticles: 120,
          totalComments: 890,
          totalPayments: 2340,
          totalTickets: 67
        };
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
          <div className="animate-pulse">
            <div className="h-10 bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl w-1/3 mb-6 animate-pulse"></div>
            <div className="h-6 bg-gradient-to-r from-indigo-200 to-blue-200 rounded-xl w-1/2 mb-12 animate-pulse"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 mb-12">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`h-40 rounded-3xl animate-pulse shadow-lg ${
                  i % 6 === 0 ? 'bg-gradient-to-br from-purple-200 to-pink-200' :
                  i % 6 === 1 ? 'bg-gradient-to-br from-emerald-200 to-teal-200' :
                  i % 6 === 2 ? 'bg-gradient-to-br from-amber-200 to-orange-200' :
                  i % 6 === 3 ? 'bg-gradient-to-br from-rose-200 to-pink-200' :
                  i % 6 === 4 ? 'bg-gradient-to-br from-violet-200 to-purple-200' :
                  'bg-gradient-to-br from-cyan-200 to-blue-200'
                }`}></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <div className="h-[500px] bg-gradient-to-br from-emerald-200 via-teal-200 to-cyan-200 rounded-3xl animate-pulse shadow-xl"></div>
              <div className="h-[500px] bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 rounded-3xl animate-pulse shadow-xl"></div>
            </div>
            <div className="h-[400px] bg-gradient-to-br from-violet-200 via-purple-200 to-pink-200 rounded-3xl animate-pulse shadow-xl"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 flex items-center justify-center">
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
              <XCircleIcon className="h-12 w-12 text-rose-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">خطا در بارگذاری داده‌ها</h3>
            <p className="text-lg text-gray-600 mb-8">متأسفانه امکان بارگذاری اطلاعات داشبورد وجود ندارد.</p>
            <button 
              onClick={() => window.location.reload()}
              className="group relative overflow-hidden px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative">تلاش مجدد</span>
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        {/* Header Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-purple-50 to-pink-50 border border-purple-200/50 shadow-xl mb-8">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/5 via-pink-400/5 to-indigo-400/5"></div>
          <div className="relative p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100">
                    <SparklesIcon className="h-8 w-8 text-purple-600" />
                  </div>
                  <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600">
                    داشبورد مدیریت
                  </h1>
                </div>
                <p className="text-xl text-gray-600 font-medium pr-16">
                  خوش آمدید! در اینجا می‌توانید تمام بخش‌های سیستم را مدیریت کنید.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200/50 shadow-lg">
                  <p className="text-sm font-semibold text-gray-500 mb-2">آخرین بروزرسانی</p>
                  <p className="text-xl font-bold text-gray-800">{new Date().toLocaleDateString('fa-IR')}</p>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 border border-emerald-200/50 shadow-lg">
                  <p className="text-sm font-semibold text-emerald-600 mb-2">وضعیت سیستم</p>
                  <p className="text-xl font-bold text-emerald-700">آنلاین</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100">
              <ChartBarIcon className="h-6 w-6 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">آمار کلی</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            <div className="animate-fadeInUp" style={{ animationDelay: '0ms' }}>
              <StatsCard
                title="کل کاربران"
                value={stats?.totalUsers?.toLocaleString('fa-IR') || '0'}
                icon={UsersIcon}
                color="#ff6b6b"
                trend="+12%"
                trendType="up"
              />
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              <StatsCard
                title="دوره‌ها"
                value={stats?.totalCourses?.toLocaleString('fa-IR') || '0'}
                icon={AcademicCapIcon}
                color="#4ecdc4"
                trend="+8%"
                trendType="up"
              />
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <StatsCard
                title="مقالات"
                value={stats?.totalArticles?.toLocaleString('fa-IR') || '0'}
                icon={DocumentTextIcon}
                color="#45b7d1"
                trend="+15%"
                trendType="up"
              />
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '300ms' }}>
              <StatsCard
                title="نظرات"
                value={stats?.totalComments?.toLocaleString('fa-IR') || '0'}
                icon={ChatBubbleLeftRightIcon}
                color="#96ceb4"
                trend="+23%"
                trendType="up"
              />
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '400ms' }}>
              <StatsCard
                title="پرداخت‌ها"
                value={stats?.totalPayments?.toLocaleString('fa-IR') || '0'}
                icon={CreditCardIcon}
                color="#54a0ff"
                trend="+18%"
                trendType="up"
              />
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '500ms' }}>
              <StatsCard
                title="تیکت‌ها"
                value={stats?.totalTickets?.toLocaleString('fa-IR') || '0'}
                icon={ExclamationTriangleIcon}
                color="#feca57"
                trend="-5%"
                trendType="down"
              />
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gray-100">
              <SparklesIcon className="h-5 w-5 text-gray-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">دسترسی سریع</h2>
          </div>
          <div className="animate-fadeInUp" style={{ animationDelay: '600ms' }}>
            <QuickActions />
          </div>
        </div>

        {/* Slider Manager Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gray-100">
              <EyeIcon className="h-5 w-5 text-gray-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">مدیریت اسلایدر</h2>
          </div>
          <div className="animate-fadeInUp" style={{ animationDelay: '700ms' }}>
            <SliderManager />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
