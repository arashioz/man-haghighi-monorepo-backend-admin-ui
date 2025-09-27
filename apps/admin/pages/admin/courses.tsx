import { useState, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Layout from '../../components/Layout';
import { coursesAPI, Course, uploadAPI } from '../../lib/api';
import {
  AcademicCapIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  PlayIcon,
  CurrencyDollarIcon,
  ClockIcon,
  UsersIcon,
  PhotoIcon,
  VideoCameraIcon,
  CloudArrowUpIcon,
} from '@heroicons/react/24/outline';

// Course interface is now imported from api.ts

const CourseCard = ({ course }: { course: Course }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200/60 hover:border-gray-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
      <div className="relative">
        <img
          src={course.hero || '/placeholder-course.jpg'}
          alt={course.title}
          className="w-full h-40 object-cover rounded-t-lg"
        />
        <div className="absolute top-2 left-2 bg-gray-900 text-white px-2 py-1 rounded text-xs">
          {course.seasons} فصل
        </div>
      </div>

      <div className="p-4">
        <div className="mb-3">
          <h3 className="font-medium text-gray-900 mb-1">{course.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3 space-x-reverse text-sm text-gray-500">
            <div className="flex items-center space-x-1 space-x-reverse">
              <CurrencyDollarIcon className="h-3 w-3" />
              <span>{course.price.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1 space-x-reverse">
              <ClockIcon className="h-3 w-3" />
              <span>{course.time}</span>
            </div>
            <div className="flex items-center space-x-1 space-x-reverse">
              <UsersIcon className="h-3 w-3" />
              <span>{course.users?.length || 0}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
            >
              <EyeIcon className="h-3 w-3 text-gray-600" />
            </button>
            <button className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
              <PencilIcon className="h-3 w-3 text-gray-600" />
            </button>
            <button className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
              <TrashIcon className="h-3 w-3 text-gray-600" />
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="pt-3 border-t border-gray-200">
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-500">عنوان انگلیسی:</span>
                <span className="mr-2 font-medium">{course.enTitle}</span>
              </div>
              <div>
                <span className="text-gray-500">تعداد اپیزود:</span>
                <span className="mr-2 font-medium">{course.episodes?.length || 0}</span>
              </div>
              <div>
                <span className="text-gray-500">تعداد دانشجو:</span>
                <span className="mr-2 font-medium">{course.users?.length || 0}</span>
              </div>
              <div>
                <span className="text-gray-500">تاریخ ایجاد:</span>
                <span className="mr-2 font-medium">
                  {new Date(course.createdAt).toLocaleDateString('fa-IR')}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const FileUploadComponent = ({ 
  type, 
  onUpload, 
  isUploading 
}: { 
  type: 'image' | 'video'; 
  onUpload: (file: File) => void;
  isUploading: boolean;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex items-center space-x-2 space-x-reverse">
      <input
        ref={fileInputRef}
        type="file"
        accept={type === 'image' ? 'image/*' : 'video/*'}
        onChange={handleFileSelect}
        className="hidden"
      />
      <button
        type="button"
        onClick={handleClick}
        disabled={isUploading}
        className={`flex items-center space-x-2 space-x-reverse px-3 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed ${
          type === 'image' ? 'hover:border-blue-300 hover:text-blue-700' : 'hover:border-purple-300 hover:text-purple-700'
        }`}
      >
        {isUploading ? (
          <CloudArrowUpIcon className="h-4 w-4 animate-pulse" />
        ) : type === 'image' ? (
          <PhotoIcon className="h-4 w-4" />
        ) : (
          <VideoCameraIcon className="h-4 w-4" />
        )}
        <span>
          {isUploading ? 'در حال آپلود...' : type === 'image' ? 'آپلود تصویر' : 'آپلود ویدیو'}
        </span>
      </button>
    </div>
  );
};

const AddCourseModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    title: '',
    enTitle: '',
    description: '',
    price: '',
    hero: '',
    Intro: '',
    time: '',
    seasons: '',
  });
  
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);

  const queryClient = useQueryClient();
  const addCourseMutation = useMutation({
    mutationFn: (courseData: any) => coursesAPI.create(courseData),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-courses']);
      onClose();
      setFormData({
        title: '',
        enTitle: '',
        description: '',
        price: '',
        hero: '',
        Intro: '',
        time: '',
        seasons: '',
      });
    },
  });

  const handleImageUpload = async (file: File) => {
    setIsUploadingImage(true);
    try {
      const response = await uploadAPI.uploadCourseImage(file);
      setFormData(prev => ({ ...prev, hero: response.data.url }));
    } catch (error) {
      console.error('Image upload failed:', error);
      alert('خطا در آپلود تصویر');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleVideoUpload = async (file: File) => {
    setIsUploadingVideo(true);
    try {
      const response = await uploadAPI.uploadEpisodeVideo(file);
      // در اینجا می‌توانید URL ویدیو را ذخیره کنید یا به اپیزود اضافه کنید
      console.log('Video uploaded:', response.data.url);
      alert('ویدیو با موفقیت آپلود شد!');
    } catch (error) {
      console.error('Video upload failed:', error);
      alert('خطا در آپلود ویدیو');
    } finally {
      setIsUploadingVideo(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourseMutation.mutate({
      ...formData,
      price: parseInt(formData.price),
      seasons: parseInt(formData.seasons),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">افزودن دوره جدید</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">عنوان دوره</label>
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
            <label className="block text-sm font-medium text-gray-700 mb-1">توضیحات</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              rows={3}
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">قیمت (تومان)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">مدت زمان</label>
              <input
                type="text"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="input-field"
                placeholder="مثال: 10 ساعت"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">تعداد فصل</label>
              <input
                type="number"
                value={formData.seasons}
                onChange={(e) => setFormData({ ...formData, seasons: e.target.value })}
                className="input-field"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">آدرس تصویر</label>
            <div className="space-y-2">
              <input
                type="url"
                value={formData.hero}
                onChange={(e) => setFormData({ ...formData, hero: e.target.value })}
                className="input-field"
                placeholder="آدرس تصویر یا آپلود کنید"
              />
              <FileUploadComponent
                type="image"
                onUpload={handleImageUpload}
                isUploading={isUploadingImage}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">مقدمه</label>
            <textarea
              value={formData.Intro}
              onChange={(e) => setFormData({ ...formData, Intro: e.target.value })}
              className="input-field"
              rows={2}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">آپلود ویدیو دوره</label>
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg">
              <FileUploadComponent
                type="video"
                onUpload={handleVideoUpload}
                isUploading={isUploadingVideo}
              />
              <p className="text-sm text-gray-500 mt-2">
                فرمت‌های مجاز: MP4, AVI, MOV, WMV, FLV, WebM, MKV (حداکثر 500MB)
              </p>
            </div>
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
              disabled={addCourseMutation.isPending}
              className="btn-primary"
            >
              {addCourseMutation.isPending ? 'در حال افزودن...' : 'افزودن دوره'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const { data: courses, isLoading, error } = useQuery({
    queryKey: ['admin-courses'],
    queryFn: async () => {
      try {
        const response = await coursesAPI.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching courses:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,
  });

  const filteredCourses = courses?.filter((course: Course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.enTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-8 bg-gradient-to-r from-indigo-200 to-purple-200 rounded w-1/4 mb-4 animate-pulse"></div>
          <div className="h-4 bg-gradient-to-r from-emerald-200 to-teal-200 rounded w-1/2 mb-8 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`h-80 rounded-xl animate-pulse ${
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
            <AcademicCapIcon className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">خطا در بارگذاری دوره‌ها</h3>
          <p className="text-gray-500">لطفاً دوباره تلاش کنید.</p>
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
                <h1 className="text-2xl font-semibold text-gray-900">مدیریت دوره‌ها</h1>
                <p className="text-sm text-gray-600 mt-1">
                  مدیریت و نظارت بر دوره‌های آموزشی
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-2 space-x-reverse"
              >
                <PlusIcon className="h-4 w-4" />
                <span>افزودن دوره</span>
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
                  <p className="text-sm font-medium text-gray-600">کل دوره‌ها</p>
                  <p className="text-2xl font-bold text-gray-900">{courses?.length || 0}</p>
                </div>
                <div className="p-2 rounded-lg bg-blue-100">
                  <AcademicCapIcon className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">کل دانشجویان</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {courses?.reduce((total: number, course: Course) => total + (course.users?.length || 0), 0) || 0}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-emerald-100">
                  <UsersIcon className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">کل اپیزودها</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {courses?.reduce((total: number, course: Course) => total + (course.episodes?.length || 0), 0) || 0}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-purple-100">
                  <PlayIcon className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">میانگین قیمت</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {courses?.length ? Math.round(courses.reduce((total: number, course: Course) => total + course.price, 0) / courses.length).toLocaleString() : 0}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-orange-100">
                  <CurrencyDollarIcon className="h-5 w-5 text-orange-600" />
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
                    placeholder="جستجو در دوره‌ها..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  />
                </div>
                <button className="px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200">
                  فیلتر پیشرفته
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

        {/* Courses List */}
        <div className="px-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCourses?.map((course: Course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">دوره</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">قیمت</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">دانشجویان</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">اپیزودها</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">تاریخ ایجاد</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCourses?.map((course: Course) => (
                      <tr key={course.id} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img
                              src={course.hero || '/placeholder-course.jpg'}
                              alt={course.title}
                              className="w-10 h-10 object-cover rounded-lg ml-3"
                            />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{course.title}</div>
                              <div className="text-sm text-gray-500">{course.enTitle}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {course.price.toLocaleString()} تومان
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{course.users?.length || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{course.episodes?.length || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(course.createdAt).toLocaleDateString('fa-IR')}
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

          {filteredCourses?.length === 0 && (
            <div className="text-center py-12">
              <AcademicCapIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">دوره‌ای یافت نشد</h3>
              <p className="text-gray-500">هیچ دوره‌ای با این معیارها پیدا نشد.</p>
            </div>
          )}
        </div>
      </div>

      <AddCourseModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </Layout>
  );
}
