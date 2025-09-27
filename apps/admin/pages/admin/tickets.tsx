import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { ticketsAPI, Ticket } from '../../lib/api';
import {
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  UserIcon,
  CalendarIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

// Ticket interface is now imported from api.ts

const TicketCard = ({ ticket }: { ticket: Ticket }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const queryClient = useQueryClient();

  const closeTicketMutation = useMutation({
    mutationFn: () => ticketsAPI.close(ticket.id),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-tickets']);
    },
  });

  const answerTicketMutation = useMutation({
    mutationFn: (message: string) => ticketsAPI.answer(ticket.id, message),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-tickets']);
      setNewMessage('');
    },
  });

  const handleAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      answerTicketMutation.mutate(newMessage);
    }
  };

  return (
    <div className={`card hover:shadow-md transition-shadow duration-200 ${
      ticket.open === true ? 'border-orange-200 bg-orange-50' : 'border-gray-200 bg-gray-50'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 space-x-reverse">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            ticket.open === true ? 'bg-orange-100' : 'bg-gray-100'
          }`}>
            <ExclamationTriangleIcon className={`h-5 w-5 ${
              ticket.open === true ? 'text-orange-600' : 'text-gray-600'
            }`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 space-x-reverse mb-1">
              <h4 className="font-medium text-gray-900">{ticket.title || 'بدون عنوان'}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                ticket.open === true ? 'bg-orange-100 text-orange-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {ticket.open === true ? 'باز' : 'بسته'}
              </span>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600 mb-2">
              <div className="flex items-center space-x-1 space-x-reverse">
                <UserIcon className="h-4 w-4" />
                <span>{ticket.user?.name || 'کاربر ناشناس'}</span>
              </div>
              <div className="flex items-center space-x-1 space-x-reverse">
                <ChatBubbleLeftRightIcon className="h-4 w-4" />
                <span>{ticket.messages?.length || 0} پیام</span>
              </div>
              <div className="flex items-center space-x-1 space-x-reverse">
                <CalendarIcon className="h-4 w-4" />
                <span>{ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString('fa-IR') : 'تاریخ نامشخص'}</span>
              </div>
            </div>
            <p className="text-sm text-gray-700">
              {ticket.messages?.[0]?.content?.substring(0, 100) || 'بدون محتوا'}...
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
          {ticket.open === true && (
            <button
              onClick={() => closeTicketMutation.mutate()}
              disabled={closeTicketMutation.isPending}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {showDetails && (
        <div className="pt-4 border-t border-gray-200">
          <div className="space-y-4">
            {/* Messages */}
            <div className="space-y-3">
              <h5 className="font-medium text-gray-900">تاریخچه پیام‌ها</h5>
              {ticket.messages?.map((message) => (
                <div
                  key={message.id}
                  className={`p-3 rounded-lg ${
                    message.isAdmin 
                      ? 'bg-blue-50 border-r-4 border-blue-500' 
                      : 'bg-gray-50 border-r-4 border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${
                      message.isAdmin ? 'text-blue-700' : 'text-gray-700'
                    }`}>
                      {message.isAdmin ? 'مدیر' : ticket.user?.name || 'کاربر ناشناس'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {message.createdAt ? new Date(message.createdAt).toLocaleString('fa-IR') : 'تاریخ نامشخص'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{message.content || 'بدون محتوا'}</p>
                </div>
              ))}
            </div>

            {/* Reply Form */}
            {ticket.open === true && (
              <form onSubmit={handleAnswer} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    پاسخ به تیکت
                  </label>
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="input-field"
                    rows={3}
                    placeholder="پاسخ خود را بنویسید..."
                    required
                  />
                </div>
                <div className="flex items-center justify-end">
                  <button
                    type="submit"
                    disabled={answerTicketMutation.isPending}
                    className="btn-primary"
                  >
                    {answerTicketMutation.isPending ? 'در حال ارسال...' : 'ارسال پاسخ'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function TicketsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'closed'>('all');

  const { data: tickets, isLoading, error } = useQuery({
    queryKey: ['admin-tickets'],
    queryFn: async () => {
      try {
        const response = await ticketsAPI.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching tickets:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  const filteredTickets = tickets?.filter((ticket: Ticket) => {
    if (!ticket || !ticket.user || !ticket.messages) return false;
    
    const matchesSearch = ticket.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.messages.some(msg => msg.content?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || 
                        (filterStatus === 'open' && ticket.open === true) ||
                        (filterStatus === 'closed' && ticket.open === false);
    
    return matchesSearch && matchesFilter;
  }) || [];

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
            <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری تیکت‌ها</h3>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">تیکت‌های پشتیبانی</h1>
            <p className="text-lg text-gray-600">
              مدیریت و پاسخ به درخواست‌های پشتیبانی کاربران
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">کل تیکت‌ها</p>
              <p className="text-2xl font-bold text-gray-900">{tickets?.length || 0}</p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">تیکت‌های باز</p>
              <p className="text-2xl font-bold text-orange-600">
                {tickets?.filter((t: Ticket) => t?.open === true).length || 0}
              </p>
            </div>
            <ClockIcon className="h-8 w-8 text-orange-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">تیکت‌های بسته</p>
              <p className="text-2xl font-bold text-green-600">
                {tickets?.filter((t: Ticket) => t?.open === false).length || 0}
              </p>
            </div>
            <CheckIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">تیکت‌های امروز</p>
              <p className="text-2xl font-bold text-purple-600">
                {tickets?.filter((t: Ticket) => {
                  if (!t?.createdAt) return false;
                  const today = new Date();
                  const ticketDate = new Date(t.createdAt);
                  return ticketDate.toDateString() === today.toDateString();
                }).length || 0}
              </p>
            </div>
            <CalendarIcon className="h-8 w-8 text-purple-600" />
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
                placeholder="جستجو در تیکت‌ها..."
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
                onClick={() => setFilterStatus('open')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'open' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                باز
              </button>
              <button
                onClick={() => setFilterStatus('closed')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'closed' 
                    ? 'bg-gray-100 text-gray-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                بسته
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {filteredTickets?.map((ticket: Ticket) => (
          <TicketCard key={ticket?.id || Math.random()} ticket={ticket} />
        ))}
      </div>

      {filteredTickets?.length === 0 && (
        <div className="text-center py-12">
          <ExclamationTriangleIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">تیکتی یافت نشد</h3>
          <p className="text-gray-500">هیچ تیکتی با این معیارها پیدا نشد.</p>
        </div>
      )}
    </Layout>
  );
}
