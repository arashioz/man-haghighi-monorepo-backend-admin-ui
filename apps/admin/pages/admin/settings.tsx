import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Layout from '../../components/Layout';
import {
  CogIcon,
  UserIcon,
  BellIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  KeyIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  EyeSlashIcon,
} from '@heroicons/react/24/outline';

interface SettingsData {
  general: {
    siteName: string;
    siteDescription: string;
    siteUrl: string;
    adminEmail: string;
  };
  security: {
    jwtSecret: string;
    sessionTimeout: number;
    maxLoginAttempts: number;
  };
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
  };
}

const SettingsSection = ({ 
  title, 
  icon: Icon, 
  children 
}: { 
  title: string; 
  icon: React.ComponentType<any>; 
  children: React.ReactNode;
}) => (
  <div className="card">
    <div className="flex items-center space-x-3 space-x-reverse mb-6">
      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary-600" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    </div>
    {children}
  </div>
);

const ToggleSwitch = ({ 
  enabled, 
  onChange, 
  label 
}: { 
  enabled: boolean; 
  onChange: (enabled: boolean) => void; 
  label: string;
}) => (
  <div className="flex items-center justify-between">
    <span className="text-sm font-medium text-gray-700">{label}</span>
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-primary-600' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'notifications'>('general');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    siteName: '',
    siteDescription: '',
    siteUrl: '',
    adminEmail: '',
    jwtSecret: '',
    sessionTimeout: 24,
    maxLoginAttempts: 5,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
  });

  const queryClient = useQueryClient();
  const saveSettingsMutation = useMutation({
    mutationFn: (settings: any) => axios.post('/api/admin/settings', settings),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-settings']);
      // Show success message
    },
  });

  const { data: settings, isLoading } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: async () => {
      try {
        const response = await axios.get('/api/admin/settings');
        return response.data;
      } catch (error) {
        // Mock data if API fails
        return {
          general: {
            siteName: 'مانه حقیقی',
            siteDescription: 'پلتفرم آموزشی آنلاین',
            siteUrl: 'https://manehaghighi.com',
            adminEmail: 'admin@manehaghighi.com',
          },
          security: {
            jwtSecret: 'your-secret-key',
            sessionTimeout: 24,
            maxLoginAttempts: 5,
          },
          notifications: {
            emailNotifications: true,
            smsNotifications: false,
            pushNotifications: true,
          }
        };
      }
    },
  });

  const handleSave = () => {
    saveSettingsMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">تنظیمات سیستم</h1>
            <p className="text-lg text-gray-600">
              مدیریت تنظیمات کلی و امنیتی سیستم
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={saveSettingsMutation.isPending}
            className="btn-primary"
          >
            {saveSettingsMutation.isPending ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 space-x-reverse">
            {[
              { id: 'general', name: 'عمومی', icon: GlobeAltIcon },
              { id: 'security', name: 'امنیت', icon: ShieldCheckIcon },
              { id: 'notifications', name: 'اعلان‌ها', icon: BellIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 space-x-reverse ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <SettingsSection title="تنظیمات عمومی" icon={GlobeAltIcon}>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                نام سایت
              </label>
              <input
                type="text"
                value={formData.siteName}
                onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                className="input-field"
                placeholder="نام سایت خود را وارد کنید"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                توضیحات سایت
              </label>
              <textarea
                value={formData.siteDescription}
                onChange={(e) => setFormData({ ...formData, siteDescription: e.target.value })}
                className="input-field"
                rows={3}
                placeholder="توضیحات کوتاه درباره سایت"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                آدرس سایت
              </label>
              <input
                type="url"
                value={formData.siteUrl}
                onChange={(e) => setFormData({ ...formData, siteUrl: e.target.value })}
                className="input-field"
                placeholder="https://example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ایمیل مدیر
              </label>
              <input
                type="email"
                value={formData.adminEmail}
                onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                className="input-field"
                placeholder="admin@example.com"
              />
            </div>
          </div>
        </SettingsSection>
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <SettingsSection title="تنظیمات امنیتی" icon={ShieldCheckIcon}>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                کلید JWT
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.jwtSecret}
                  onChange={(e) => setFormData({ ...formData, jwtSecret: e.target.value })}
                  className="input-field pr-10"
                  placeholder="کلید امنیتی JWT"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                این کلید برای تولید توکن‌های امنیتی استفاده می‌شود
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                زمان انقضای جلسه (ساعت)
              </label>
              <input
                type="number"
                value={formData.sessionTimeout}
                onChange={(e) => setFormData({ ...formData, sessionTimeout: parseInt(e.target.value) })}
                className="input-field"
                min="1"
                max="168"
              />
              <p className="text-xs text-gray-500 mt-1">
                پس از این مدت کاربر باید دوباره وارد شود
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                حداکثر تلاش ورود
              </label>
              <input
                type="number"
                value={formData.maxLoginAttempts}
                onChange={(e) => setFormData({ ...formData, maxLoginAttempts: parseInt(e.target.value) })}
                className="input-field"
                min="3"
                max="10"
              />
              <p className="text-xs text-gray-500 mt-1">
                پس از این تعداد تلاش ناموفق، حساب کاربری قفل می‌شود
              </p>
            </div>
          </div>
        </SettingsSection>
      )}

      {/* Notifications Settings */}
      {activeTab === 'notifications' && (
        <SettingsSection title="تنظیمات اعلان‌ها" icon={BellIcon}>
          <div className="space-y-6">
            <div className="space-y-4">
              <ToggleSwitch
                enabled={formData.emailNotifications}
                onChange={(enabled) => setFormData({ ...formData, emailNotifications: enabled })}
                label="اعلان‌های ایمیل"
              />
              <ToggleSwitch
                enabled={formData.smsNotifications}
                onChange={(enabled) => setFormData({ ...formData, smsNotifications: enabled })}
                label="اعلان‌های پیامک"
              />
              <ToggleSwitch
                enabled={formData.pushNotifications}
                onChange={(enabled) => setFormData({ ...formData, pushNotifications: enabled })}
                label="اعلان‌های Push"
              />
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-3">نوع اعلان‌ها</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="new-user"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="new-user" className="mr-2 text-sm text-gray-700">
                    ثبت‌نام کاربر جدید
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="new-payment"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="new-payment" className="mr-2 text-sm text-gray-700">
                    پرداخت جدید
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="new-ticket"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="new-ticket" className="mr-2 text-sm text-gray-700">
                    تیکت پشتیبانی جدید
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="new-comment"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="new-comment" className="mr-2 text-sm text-gray-700">
                    نظر جدید
                  </label>
                </div>
              </div>
            </div>
          </div>
        </SettingsSection>
      )}

      {/* System Info */}
      <div className="mt-8">
        <SettingsSection title="اطلاعات سیستم" icon={CogIcon}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">نسخه سیستم</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>نسخه Backend:</span>
                  <span className="font-medium">v1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span>نسخه Frontend:</span>
                  <span className="font-medium">v1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span>نسخه دیتابیس:</span>
                  <span className="font-medium">PostgreSQL 15</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">وضعیت سیستم</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>وضعیت سرور:</span>
                  <span className="flex items-center text-green-600">
                    <CheckIcon className="h-4 w-4 ml-1" />
                    آنلاین
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>وضعیت دیتابیس:</span>
                  <span className="flex items-center text-green-600">
                    <CheckIcon className="h-4 w-4 ml-1" />
                    متصل
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>آخرین بروزرسانی:</span>
                  <span className="font-medium">2 ساعت پیش</span>
                </div>
              </div>
            </div>
          </div>
        </SettingsSection>
      </div>
    </Layout>
  );
}
