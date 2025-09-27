import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { articlesAPI, Article } from '../../lib/api';
import {
  DocumentTextIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  CalendarIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

// Article interface is now imported from api.ts

const ArticleCard = ({ article }: { article: Article }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="relative mb-4">
        <img
          src={article.hero || '/placeholder-article.jpg'}
          alt={article.title}
          className="w-full h-48 object-cover rounded-lg"
        />
        <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
          {new Date(article.createdAt).toLocaleDateString('fa-IR')}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-3">{article.description}</p>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-500">
          <div className="flex items-center space-x-1 space-x-reverse">
            <ChatBubbleLeftRightIcon className="h-4 w-4" />
            <span>{article.comments?.length || 0} نظر</span>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <ClockIcon className="h-4 w-4" />
            <span>{article.content.length} کاراکتر</span>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
            <PencilIcon className="h-5 w-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="pt-4 border-t border-gray-200">
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-gray-500">عنوان انگلیسی:</span>
              <span className="mr-2 font-medium">{article.enTitle}</span>
            </div>
            <div>
              <span className="text-gray-500">تعداد نظرات:</span>
              <span className="mr-2 font-medium">{article.comments?.length || 0}</span>
            </div>
            <div>
              <span className="text-gray-500">تاریخ ایجاد:</span>
              <span className="mr-2 font-medium">
                {new Date(article.createdAt).toLocaleDateString('fa-IR')}
              </span>
            </div>
            <div>
              <span className="text-gray-500">محتوای کوتاه:</span>
              <p className="mt-1 text-gray-700 line-clamp-2">
                {article.content.substring(0, 200)}...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AddArticleModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    title: '',
    enTitle: '',
    description: '',
    content: '',
    hero: '',
  });

  const queryClient = useQueryClient();
  const addArticleMutation = useMutation({
    mutationFn: (articleData: any) => articlesAPI.create(articleData),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-articles']);
      onClose();
      setFormData({
        title: '',
        enTitle: '',
        description: '',
        content: '',
        hero: '',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addArticleMutation.mutate(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">افزودن مقاله جدید</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">عنوان مقاله</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">عنوان انگلیسی</label>
              <input
                type="text"
                value={formData.enTitle}
                onChange={(e) => setFormData({ ...formData, enTitle: e.target.value })}
                className="input-field"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">توضیحات کوتاه</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              rows={3}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">محتوای کامل</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="input-field"
              rows={8}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">آدرس تصویر</label>
            <input
              type="url"
              value={formData.hero}
              onChange={(e) => setFormData({ ...formData, hero: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="flex items-center justify-end space-x-3 space-x-reverse pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={addArticleMutation.isPending}
              className="btn-primary"
            >
              {addArticleMutation.isPending ? 'در حال افزودن...' : 'افزودن مقاله'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function ArticlesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const { data: articles, isLoading, error } = useQuery({
    queryKey: ['admin-articles'],
    queryFn: async () => {
      try {
        const response = await articlesAPI.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching articles:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  const filteredArticles = articles?.filter((article: Article) =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.enTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-xl"></div>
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
            <DocumentTextIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری مقالات</h3>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">مدیریت مقالات</h1>
            <p className="text-lg text-gray-600">
              مدیریت و نظارت بر مقالات وبلاگ
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center space-x-2 space-x-reverse"
          >
            <PlusIcon className="h-5 w-5" />
            <span>افزودن مقاله</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">کل مقالات</p>
              <p className="text-2xl font-bold text-gray-900">{articles?.length || 0}</p>
            </div>
            <DocumentTextIcon className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">کل نظرات</p>
              <p className="text-2xl font-bold text-green-600">
                {articles?.reduce((total: number, article: Article) => total + (article.comments?.length || 0), 0) || 0}
              </p>
            </div>
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">میانگین نظرات</p>
              <p className="text-2xl font-bold text-purple-600">
                {articles?.length ? Math.round(articles.reduce((total: number, article: Article) => total + (article.comments?.length || 0), 0) / articles.length) : 0}
              </p>
            </div>
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">مقالات این ماه</p>
              <p className="text-2xl font-bold text-orange-600">
                {articles?.filter((article: Article) => {
                  const createdAt = new Date(article.createdAt);
                  const monthAgo = new Date();
                  monthAgo.setMonth(monthAgo.getMonth() - 1);
                  return createdAt > monthAgo;
                }).length || 0}
              </p>
            </div>
            <CalendarIcon className="h-8 w-8 text-orange-600" />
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
                placeholder="جستجو در مقالات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button className="btn-secondary">
              فیلتر پیشرفته
            </button>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <div className="w-4 h-4 grid grid-cols-2 gap-1">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg ${viewMode === 'table' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <div className="w-4 h-4 flex flex-col space-y-1">
                <div className="h-1 bg-current rounded-sm"></div>
                <div className="h-1 bg-current rounded-sm"></div>
                <div className="h-1 bg-current rounded-sm"></div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Articles List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles?.map((article: Article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="table-header">مقاله</th>
                  <th className="table-header">توضیحات</th>
                  <th className="table-header">نظرات</th>
                  <th className="table-header">تاریخ ایجاد</th>
                  <th className="table-header">عملیات</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredArticles?.map((article: Article) => (
                  <tr key={article.id} className="hover:bg-gray-50">
                    <td className="table-cell">
                      <div className="flex items-center">
                        <img
                          src={article.hero || '/placeholder-article.jpg'}
                          alt={article.title}
                          className="w-12 h-12 object-cover rounded-lg ml-3"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{article.title}</div>
                          <div className="text-sm text-gray-500">{article.enTitle}</div>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell">
                      <div className="text-sm text-gray-900 max-w-xs truncate">
                        {article.description}
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className="text-sm text-gray-900">{article.comments?.length || 0}</span>
                    </td>
                    <td className="table-cell">
                      <span className="text-sm text-gray-900">
                        {new Date(article.createdAt).toLocaleDateString('fa-IR')}
                      </span>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <button className="text-blue-600 hover:text-blue-800">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-800">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredArticles?.length === 0 && (
        <div className="text-center py-12">
          <DocumentTextIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">مقاله‌ای یافت نشد</h3>
          <p className="text-gray-500">هیچ مقاله‌ای با این معیارها پیدا نشد.</p>
        </div>
      )}

      <AddArticleModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </Layout>
  );
}
