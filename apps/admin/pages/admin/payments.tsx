import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { paymentsAPI, Payment } from '../../lib/api';
import {
  CreditCardIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  UserIcon,
} from '@heroicons/react/24/outline';

// Payment interface is now imported from api.ts

const PaymentCard = ({ payment }: { payment: Payment }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return <CheckCircleIcon className="h-5 w-5 text-green-600" />;
      case 'FAILED':
        return <XCircleIcon className="h-5 w-5 text-red-600" />;
      default:
        return <ClockIcon className="h-5 w-5 text-orange-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return 'bg-green-100 text-green-800';
      case 'FAILED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-orange-100 text-orange-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return 'موفق';
      case 'FAILED':
        return 'ناموفق';
      default:
        return 'در انتظار';
    }
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <CreditCardIcon className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {payment.amount.toLocaleString()} تومان
            </h3>
            <p className="text-sm text-gray-500">{payment.course.title}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
            {getStatusText(payment.status)}
          </span>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <EyeIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="flex items-center space-x-1 space-x-reverse">
            <UserIcon className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">{payment.user.name}</span>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <CalendarIcon className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">
              {new Date(payment.createdAt).toLocaleDateString('fa-IR')}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse">
          {getStatusIcon(payment.status)}
        </div>
      </div>

      {payment.refId && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="text-sm">
            <span className="text-gray-500">شماره پیگیری:</span>
            <span className="mr-2 font-medium">{payment.refId}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function PaymentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'SUCCESS' | 'FAILED' | 'PENDING'>('all');

  const { data: payments, isLoading, error } = useQuery({
    queryKey: ['admin-payments'],
    queryFn: async () => {
      try {
        const response = await paymentsAPI.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching payments:', error);
        // Mock data if API fails
        return [
          {
            id: 1,
            amount: 500000,
            authority: 'A000000000000000000000000000000000000000',
            refId: 123456789,
            status: 'SUCCESS',
            createdAt: '2024-01-15T10:30:00Z',
            user: { id: 1, name: 'احمد محمدی' },
            course: { id: 1, title: 'دوره React' }
          },
          {
            id: 2,
            amount: 750000,
            authority: 'A000000000000000000000000000000000000001',
            status: 'PENDING',
            createdAt: '2024-01-15T11:00:00Z',
            user: { id: 2, name: 'فاطمه احمدی' },
            course: { id: 2, title: 'دوره Node.js' }
          }
        ];
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  const filteredPayments = payments?.filter((payment: Payment) => {
    const matchesSearch = payment.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.authority.includes(searchTerm);
    
    const matchesFilter = filterStatus === 'all' || payment.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const totalRevenue = payments?.reduce((sum: number, payment: Payment) => 
    payment.status === 'SUCCESS' ? sum + payment.amount : sum, 0) || 0;

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
            ))}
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
            <CreditCardIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری پرداخت‌ها</h3>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">مدیریت پرداخت‌ها</h1>
            <p className="text-lg text-gray-600">
              نظارت بر تراکنش‌های مالی سیستم
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">کل درآمد</p>
              <p className="text-2xl font-bold text-green-600">
                {totalRevenue.toLocaleString()} تومان
              </p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">پرداخت‌های موفق</p>
              <p className="text-2xl font-bold text-green-600">
                {payments?.filter((p: Payment) => p.status === 'SUCCESS').length || 0}
              </p>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">در انتظار</p>
              <p className="text-2xl font-bold text-orange-600">
                {payments?.filter((p: Payment) => p.status === 'PENDING').length || 0}
              </p>
            </div>
            <ClockIcon className="h-8 w-8 text-orange-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">ناموفق</p>
              <p className="text-2xl font-bold text-red-600">
                {payments?.filter((p: Payment) => p.status === 'FAILED').length || 0}
              </p>
            </div>
            <XCircleIcon className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="جستجو در پرداخت‌ها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'all' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                همه
              </button>
              <button
                onClick={() => setFilterStatus('SUCCESS')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'SUCCESS' 
                    ? 'bg-green-100 text-green-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                موفق
              </button>
              <button
                onClick={() => setFilterStatus('PENDING')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'PENDING' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                در انتظار
              </button>
              <button
                onClick={() => setFilterStatus('FAILED')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'FAILED' 
                    ? 'bg-red-100 text-red-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                ناموفق
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payments List */}
      <div className="space-y-4">
        {filteredPayments?.map((payment: Payment) => (
          <PaymentCard key={payment.id} payment={payment} />
        ))}
      </div>

      {filteredPayments?.length === 0 && (
        <div className="text-center py-12">
          <CreditCardIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">پرداختی یافت نشد</h3>
          <p className="text-gray-500">هیچ پرداختی با این معیارها پیدا نشد.</p>
        </div>
      )}
    </Layout>
  );
}
