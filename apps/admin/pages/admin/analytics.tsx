import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { generalAPI } from '../../lib/api';
import {
  ChartBarIcon,
  UsersIcon,
  AcademicCapIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalendarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

interface AnalyticsData {
  totalUsers: number;
  totalCourses: number;
  totalArticles: number;
  totalComments: number;
  totalPayments: number;
  totalTickets: number;
  monthlyStats: {
    month: string;
    users: number;
    courses: number;
    articles: number;
    payments: number;
  }[];
  recentActivity: {
    type: string;
    count: number;
    change: number;
  }[];
}

const StatCard = ({ 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon, 
  color 
}: {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'up' | 'down';
  icon: React.ComponentType<any>;
  color: string;
}) => (
  <div className="stats-card">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <p className="text-2xl font-bold" style={{ color }}>
          {value}
        </p>
        {change !== undefined && (
          <div className={`flex items-center mt-2 text-sm ${
            changeType === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            {changeType === 'up' ? (
              <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
            ) : (
              <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
            )}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <div className={`p-3 rounded-full`} style={{ backgroundColor: `${color}15` }}>
        <Icon className="h-6 w-6" style={{ color }} />
      </div>
    </div>
  </div>
);

const ChartCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="card">
    <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
    {children}
  </div>
);

const ActivityTable = ({ activities }: { activities: any[] }) => (
  <div className="card">
    <h3 className="text-lg font-semibold text-gray-900 mb-6">فعالیت‌های اخیر</h3>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="table-header">نوع فعالیت</th>
            <th className="table-header">تعداد</th>
            <th className="table-header">تغییر</th>
            <th className="table-header">وضعیت</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {activities.map((activity, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="table-cell">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ml-3 ${
                    activity.type === 'users' ? 'bg-blue-100' :
                    activity.type === 'courses' ? 'bg-green-100' :
                    activity.type === 'articles' ? 'bg-yellow-100' :
                    activity.type === 'payments' ? 'bg-purple-100' : 'bg-gray-100'
                  }`}>
                    {activity.type === 'users' ? <UsersIcon className="h-4 w-4 text-blue-600" /> :
                     activity.type === 'courses' ? <AcademicCapIcon className="h-4 w-4 text-green-600" /> :
                     activity.type === 'articles' ? <DocumentTextIcon className="h-4 w-4 text-yellow-600" /> :
                     activity.type === 'payments' ? <CreditCardIcon className="h-4 w-4 text-purple-600" /> :
                     <ChartBarIcon className="h-4 w-4 text-gray-600" />}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {activity.type === 'users' ? 'کاربران جدید' :
                     activity.type === 'courses' ? 'دوره‌های جدید' :
                     activity.type === 'articles' ? 'مقالات جدید' :
                     activity.type === 'payments' ? 'پرداخت‌های جدید' : activity.type}
                  </span>
                </div>
              </td>
              <td className="table-cell">
                <span className="text-sm font-medium text-gray-900">{activity.count}</span>
              </td>
              <td className="table-cell">
                <span className={`text-sm font-medium ${
                  activity.change > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {activity.change > 0 ? '+' : ''}{activity.change}%
                </span>
              </td>
              <td className="table-cell">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  activity.change > 0 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {activity.change > 0 ? 'رشد' : 'کاهش'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const MonthlyChart = ({ data }: { data: any[] }) => (
  <div className="h-64 flex items-end justify-between space-x-2 space-x-reverse">
    {data.map((item, index) => (
      <div key={index} className="flex flex-col items-center flex-1">
        <div className="w-full bg-gray-200 rounded-t-lg relative">
          <div 
            className="bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all duration-500"
            style={{ 
              height: `${(item.users / Math.max(...data.map(d => d.users))) * 100}%`,
              minHeight: '20px'
            }}
          ></div>
        </div>
        <div className="mt-2 text-xs text-gray-600 text-center">
          <div className="font-medium">{item.month}</div>
          <div className="text-gray-500">{item.users} کاربر</div>
        </div>
      </div>
    ))}
  </div>
);

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  const { data: analytics, isLoading, error } = useQuery({
    queryKey: ['analytics', timeRange],
    queryFn: async () => {
      try {
        const response = await generalAPI.getStats();
        return response.data;
      } catch (error) {
        console.error('Error fetching analytics:', error);
        // Mock data if API fails
        return {
          totalUsers: 1250,
          totalCourses: 45,
          totalArticles: 120,
          totalComments: 890,
          totalPayments: 2340,
          totalTickets: 67,
          monthlyStats: [
            { month: 'فروردین', users: 120, courses: 3, articles: 8, payments: 45 },
            { month: 'اردیبهشت', users: 150, courses: 5, articles: 12, payments: 67 },
            { month: 'خرداد', users: 180, courses: 4, articles: 15, payments: 89 },
            { month: 'تیر', users: 200, courses: 6, articles: 18, payments: 112 },
            { month: 'مرداد', users: 220, courses: 7, articles: 20, payments: 134 },
            { month: 'شهریور', users: 250, courses: 8, articles: 22, payments: 156 },
          ],
          recentActivity: [
            { type: 'users', count: 45, change: 12 },
            { type: 'courses', count: 3, change: 8 },
            { type: 'articles', count: 7, change: 15 },
            { type: 'payments', count: 89, change: 18 },
          ]
        };
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-64 bg-gray-200 rounded-xl"></div>
            <div className="h-64 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ChartBarIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری آمار</h3>
          <p className="text-gray-500">لطفاً دوباره تلاش کنید.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">آمار و گزارشات</h1>
            <p className="text-lg text-gray-600">
              تحلیل و بررسی عملکرد سیستم
            </p>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="input-field"
            >
              <option value="7d">7 روز گذشته</option>
              <option value="30d">30 روز گذشته</option>
              <option value="90d">90 روز گذشته</option>
              <option value="1y">1 سال گذشته</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="کل کاربران"
          value={analytics?.totalUsers || 0}
          change={12}
          changeType="up"
          icon={UsersIcon}
          color="#3b82f6"
        />
        <StatCard
          title="کل دوره‌ها"
          value={analytics?.totalCourses || 0}
          change={8}
          changeType="up"
          icon={AcademicCapIcon}
          color="#10b981"
        />
        <StatCard
          title="کل مقالات"
          value={analytics?.totalArticles || 0}
          change={15}
          changeType="up"
          icon={DocumentTextIcon}
          color="#f59e0b"
        />
        <StatCard
          title="کل پرداخت‌ها"
          value={analytics?.totalPayments || 0}
          change={18}
          changeType="up"
          icon={CreditCardIcon}
          color="#8b5cf6"
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <ChartCard title="رشد کاربران در ماه‌های اخیر">
          <MonthlyChart data={analytics?.monthlyStats || []} />
        </ChartCard>
        
        <ChartCard title="توزیع محتوا">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-sm font-medium text-gray-900">دوره‌ها</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{analytics?.totalCourses || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-sm font-medium text-gray-900">مقالات</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{analytics?.totalArticles || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span className="text-sm font-medium text-gray-900">نظرات</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{analytics?.totalComments || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-4 h-4 bg-purple-500 rounded"></div>
                <span className="text-sm font-medium text-gray-900">تیکت‌ها</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{analytics?.totalTickets || 0}</span>
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Activity Table */}
      <ActivityTable activities={analytics?.recentActivity || []} />

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="card text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <UsersIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">نرخ رشد کاربران</h3>
          <p className="text-3xl font-bold text-blue-600 mb-2">+12%</p>
          <p className="text-sm text-gray-500">نسبت به ماه گذشته</p>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCardIcon className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">درآمد ماهانه</h3>
          <p className="text-3xl font-bold text-green-600 mb-2">2.4M</p>
          <p className="text-sm text-gray-500">تومان</p>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClockIcon className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">میانگین زمان پاسخ</h3>
          <p className="text-3xl font-bold text-purple-600 mb-2">2.5</p>
          <p className="text-sm text-gray-500">ساعت</p>
        </div>
      </div>
    </Layout>
  );
}
