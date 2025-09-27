import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { usersAPI, User } from '../../lib/api';
import {
  UsersIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline';

// User interface is now imported from api.ts

const UserCard = ({ user }: { user: User }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200/60 hover:border-gray-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">
                {user.phone || user.email || 'بدون اطلاعات تماس'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
            >
              <EyeIcon className="h-4 w-4 text-gray-600" />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
              <PencilIcon className="h-4 w-4 text-gray-600" />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
              <TrashIcon className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-3 space-x-reverse">
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              user.phoneVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {user.phoneVerified ? 'تایید شده' : 'تایید نشده'}
            </span>
            <span className="text-gray-500">
              {user.courses?.length || 0} دوره
            </span>
          </div>
          <span className="text-gray-500">
            {new Date(user.createdAt).toLocaleDateString('fa-IR')}
          </span>
        </div>

        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-500">تلفن:</span>
                <span className="mr-2 font-medium">{user.phone || 'ندارد'}</span>
              </div>
              <div>
                <span className="text-gray-500">ایمیل:</span>
                <span className="mr-2 font-medium">{user.email || 'ندارد'}</span>
              </div>
              <div>
                <span className="text-gray-500">تایید تلفن:</span>
                <span className={`mr-2 font-medium ${user.phoneVerified ? 'text-emerald-600' : 'text-red-600'}`}>
                  {user.phoneVerified ? 'بله' : 'خیر'}
                </span>
              </div>
              <div>
                <span className="text-gray-500">تایید ایمیل:</span>
                <span className={`mr-2 font-medium ${user.emailVerified ? 'text-emerald-600' : 'text-red-600'}`}>
                  {user.emailVerified ? 'بله' : 'خیر'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AddUserModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });

  const queryClient = useQueryClient();
  const addUserMutation = useMutation({
    mutationFn: (userData: any) => usersAPI.create(userData),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-users']);
      onClose();
      setFormData({ name: '', phone: '', email: '', password: '' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addUserMutation.mutate(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">افزودن کاربر جدید</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">نام</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">تلفن</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ایمیل</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">رمز عبور</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              required
            />
          </div>
          <div className="flex items-center justify-end space-x-3 space-x-reverse pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={addUserMutation.isPending}
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 disabled:opacity-50"
            >
              {addUserMutation.isPending ? 'در حال افزودن...' : 'افزودن کاربر'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const { data: users, isLoading, error } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => {
      try {
        const response = await usersAPI.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  const filteredUsers = users?.filter((user: User) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone?.includes(searchTerm) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-8 bg-gradient-to-r from-indigo-200 to-purple-200 rounded w-1/4 mb-4 animate-pulse"></div>
          <div className="h-4 bg-gradient-to-r from-emerald-200 to-teal-200 rounded w-1/2 mb-8 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`h-48 rounded-xl animate-pulse ${
                i % 6 === 0 ? 'bg-gradient-to-br from-indigo-200 to-purple-200' :
                i % 6 === 1 ? 'bg-gradient-to-br from-emerald-200 to-teal-200' :
                i % 6 === 2 ? 'bg-gradient-to-br from-amber-200 to-orange-200' :
                i % 6 === 3 ? 'bg-gradient-to-br from-rose-200 to-pink-200' :
                i % 6 === 4 ? 'bg-gradient-to-br from-violet-200 to-purple-200' :
                'bg-gradient-to-br from-cyan-200 to-blue-200'
              }`}></div>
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
            <UsersIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری کاربران</h3>
          <p className="text-slate-500">لطفاً دوباره تلاش کنید.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 mb-8">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">مدیریت کاربران</h1>
                <p className="text-sm text-gray-600 mt-1">
                  مدیریت و نظارت بر کاربران سیستم
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-2 space-x-reverse"
              >
                <PlusIcon className="h-4 w-4" />
                <span>افزودن کاربر</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="px-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">کل کاربران</p>
                  <p className="text-2xl font-bold text-gray-900">{users?.length || 0}</p>
                </div>
                <div className="p-2 rounded-lg bg-gray-100">
                  <UsersIcon className="h-5 w-5 text-gray-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">تایید شده</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {users?.filter((u: User) => u.phoneVerified).length || 0}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-emerald-100">
                  <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">کاربران فعال</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {users?.filter((u: User) => u.courses && u.courses.length > 0).length || 0}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-blue-100">
                  <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">کاربران جدید</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {users?.filter((u: User) => {
                      const createdAt = new Date(u.createdAt);
                      const weekAgo = new Date();
                      weekAgo.setDate(weekAgo.getDate() - 7);
                      return createdAt > weekAgo;
                    }).length || 0}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-orange-100">
                  <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="px-6 mb-6">
          <div className="bg-white rounded-lg border border-gray-200/60 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="relative">
                  <MagnifyingGlassIcon className="h-4 w-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="جستجو در کاربران..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  />
                </div>
                <button className="px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center space-x-2 space-x-reverse">
                  <FunnelIcon className="h-4 w-4" />
                  <span>فیلتر</span>
                </button>
                <button className="px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center space-x-2 space-x-reverse">
                  <ArrowDownTrayIcon className="h-4 w-4" />
                  <span>خروجی</span>
                </button>
              </div>
              <div className="flex items-center space-x-1 space-x-reverse">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`w-8 h-8 rounded flex items-center justify-center transition-colors duration-200 ${
                    viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  }`}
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
                  className={`w-8 h-8 rounded flex items-center justify-center transition-colors duration-200 ${
                    viewMode === 'table' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  }`}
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
        </div>

        {/* Users List */}
        <div className="px-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredUsers?.map((user: User) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">نام</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">تماس</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">وضعیت</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">دوره‌ها</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">تاریخ عضویت</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers?.map((user: User) => (
                      <tr key={user.id} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center ml-3">
                              <UsersIcon className="h-4 w-4 text-gray-600" />
                            </div>
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.phone || user.email || '-'}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            user.phoneVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {user.phoneVerified ? 'تایید شده' : 'تایید نشده'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.courses?.length || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(user.createdAt).toLocaleDateString('fa-IR')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <button className="text-gray-600 hover:text-gray-900">
                              <EyeIcon className="h-4 w-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900">
                              <PencilIcon className="h-4 w-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900">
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

          {filteredUsers?.length === 0 && (
            <div className="text-center py-12">
              <UsersIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">کاربری یافت نشد</h3>
              <p className="text-gray-500">هیچ کاربری با این معیارها پیدا نشد.</p>
            </div>
          )}
        </div>
      </div>

      <AddUserModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </Layout>
  );
}
