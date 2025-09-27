import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export default function AdminUsers() {
  const { data: users, isLoading, error } = useQuery(['admin-users'], async () => {
    const response = await axios.get('/api/users');
    return response.data;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-start py-10 px-2">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-2 text-center">لیست کاربران ادمین</h1>
        <p className="text-gray-500 mb-8 text-center">در این بخش می‌توانید کاربران ادمین را مشاهده کنید.</p>
        {isLoading && (
          <div className="flex justify-center items-center py-8">
            <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500 mr-3"></span>
            <span className="text-indigo-500">در حال بارگذاری...</span>
          </div>
        )}
        {error as any && (
          <div className="text-red-500 text-center mb-4">خطا در دریافت اطلاعات</div>
        )}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
            <thead>
              <tr className="bg-indigo-50">
                <th className="py-3 px-4 border-b text-indigo-700 font-semibold">#</th>
                <th className="py-3 px-4 border-b text-indigo-700 font-semibold">نام کاربری</th>
                <th className="py-3 px-4 border-b text-indigo-700 font-semibold">ایمیل</th>
              </tr>
            </thead>
            <tbody>
              {users?.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-6 px-4 text-center text-gray-400">کاربری یافت نشد.</td>
                </tr>
              )}
              {users?.map((user: any, idx: number) => (
                <tr key={user.id} className="hover:bg-indigo-50 transition">
                  <td className="py-3 px-4 border-b text-center">{idx + 1}</td>
                  <td className="py-3 px-4 border-b text-center font-medium text-gray-700">{user.username || '-'}</td>
                  <td className="py-3 px-4 border-b text-center text-gray-500">{user.email || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
