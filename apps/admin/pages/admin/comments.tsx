import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { commentsAPI, Comment } from '../../lib/api';
import {
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  CheckIcon,
  XMarkIcon,
  TrashIcon,
  EyeIcon,
  UserIcon,
  CalendarIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

// Comment interface is now imported from api.ts

const CommentCard = ({ comment }: { comment: Comment }) => {
  const [showDetails, setShowDetails] = useState(false);
  const queryClient = useQueryClient();

  const approveMutation = useMutation({
    mutationFn: () => commentsAPI.approve(comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-comments']);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => commentsAPI.delete(comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-comments']);
    },
  });

  return (
    <div className={`card hover:shadow-md transition-shadow duration-200 ${
      comment.approved ? 'border-green-200 bg-green-50' : 'border-orange-200 bg-orange-50'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 space-x-reverse">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            comment.approved ? 'bg-green-100' : 'bg-orange-100'
          }`}>
            <UserIcon className={`h-5 w-5 ${
              comment.approved ? 'text-green-600' : 'text-orange-600'
            }`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 space-x-reverse mb-1">
              <h4 className="font-medium text-gray-900">
                {comment.user?.name || 'کاربر ناشناس'}
              </h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                comment.approved ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
              }`}>
                {comment.approved ? 'تایید شده' : 'در انتظار تایید'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {comment.content}
            </p>
            <div className="flex items-center space-x-4 space-x-reverse text-xs text-gray-500">
              <div className="flex items-center space-x-1 space-x-reverse">
                <CalendarIcon className="h-3 w-3" />
                <span>{new Date(comment.createdAt).toLocaleDateString('fa-IR')}</span>
              </div>
              {comment.course && (
                <div className="flex items-center space-x-1 space-x-reverse">
                  <span>دوره:</span>
                  <span className="font-medium">{comment.course.title}</span>
                </div>
              )}
              {comment.article && (
                <div className="flex items-center space-x-1 space-x-reverse">
                  <span>مقاله:</span>
                  <span className="font-medium">{comment.article.title}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
          {!comment.approved && (
            <button
              onClick={() => approveMutation.mutate()}
              disabled={approveMutation.isPending}
              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            >
              <CheckIcon className="h-5 w-5" />
            </button>
          )}
          <button
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="pt-4 border-t border-gray-200">
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-gray-500">کاربر:</span>
              <span className="mr-2 font-medium">{comment.user?.name || 'ناشناس'}</span>
            </div>
            <div>
              <span className="text-gray-500">تماس:</span>
              <span className="mr-2 font-medium">
                {comment.user?.phone || comment.user?.email || 'ندارد'}
              </span>
            </div>
            <div>
              <span className="text-gray-500">محتوای کامل:</span>
              <p className="mt-1 text-gray-700 bg-white p-3 rounded-lg border">
                {comment.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function CommentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending'>('all');

  const { data: comments, isLoading, error } = useQuery({
    queryKey: ['admin-comments'],
    queryFn: async () => {
      try {
        const response = await commentsAPI.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching comments:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  const filteredComments = comments?.filter((comment: Comment) => {
    const matchesSearch = comment.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comment.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || 
                        (filterStatus === 'approved' && comment.approved) ||
                        (filterStatus === 'pending' && !comment.approved);
    
    return matchesSearch && matchesFilter;
  });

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
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری نظرات</h3>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">مدیریت نظرات</h1>
            <p className="text-lg text-gray-600">
              بررسی و تایید نظرات کاربران
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">کل نظرات</p>
              <p className="text-2xl font-bold text-gray-900">{comments?.length || 0}</p>
            </div>
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">تایید شده</p>
              <p className="text-2xl font-bold text-green-600">
                {comments?.filter((c: Comment) => c.approved).length || 0}
              </p>
            </div>
            <CheckIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">در انتظار تایید</p>
              <p className="text-2xl font-bold text-orange-600">
                {comments?.filter((c: Comment) => !c.approved).length || 0}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-orange-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">نظرات امروز</p>
              <p className="text-2xl font-bold text-purple-600">
                {comments?.filter((c: Comment) => {
                  const today = new Date();
                  const commentDate = new Date(c.createdAt);
                  return commentDate.toDateString() === today.toDateString();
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
                placeholder="جستجو در نظرات..."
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
                onClick={() => setFilterStatus('approved')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'approved' 
                    ? 'bg-green-100 text-green-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                تایید شده
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'pending' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                در انتظار
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {filteredComments?.map((comment: Comment) => (
          <CommentCard key={comment.id} comment={comment} />
        ))}
      </div>

      {filteredComments?.length === 0 && (
        <div className="text-center py-12">
          <ChatBubbleLeftRightIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">نظری یافت نشد</h3>
          <p className="text-gray-500">هیچ نظری با این معیارها پیدا نشد.</p>
        </div>
      )}
    </Layout>
  );
}
