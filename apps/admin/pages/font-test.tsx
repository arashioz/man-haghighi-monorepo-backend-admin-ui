import React from 'react';

const FontTest = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8 font-iranian">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-iranian-bold mb-8 text-center">
          تست فونت ایرانی سنس
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
          <div>
            <h2 className="text-xl font-iranian-medium mb-3">فونت عادی (400)</h2>
            <p className="font-iranian text-lg">
              این متن با فونت ایرانی سنس عادی نوشته شده است. این فونت برای متن‌های معمولی مناسب است.
            </p>
          </div>
          
          <div>
            <h2 className="text-xl font-iranian-medium mb-3">فونت سبک (300)</h2>
            <p className="font-iranian-light text-lg">
              این متن با فونت ایرانی سنس سبک نوشته شده است. این فونت برای متن‌های ظریف مناسب است.
            </p>
          </div>
          
          <div>
            <h2 className="text-xl font-iranian-medium mb-3">فونت متوسط (500)</h2>
            <p className="font-iranian-medium text-lg">
              این متن با فونت ایرانی سنس متوسط نوشته شده است. این فونت برای متن‌های مهم مناسب است.
            </p>
          </div>
          
          <div>
            <h2 className="text-xl font-iranian-medium mb-3">فونت ضخیم (700)</h2>
            <p className="font-iranian-bold text-lg">
              این متن با فونت ایرانی سنس ضخیم نوشته شده است. این فونت برای عناوین و متن‌های مهم مناسب است.
            </p>
          </div>
          
          <div className="border-t pt-6">
            <h2 className="text-xl font-iranian-medium mb-3">تست اعداد فارسی</h2>
            <p className="font-iranian text-lg persian-numbers">
              اعداد فارسی: ۱۲۳۴۵۶۷۸۹۰
            </p>
            <p className="font-iranian text-lg">
              اعداد انگلیسی: 1234567890
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FontTest;
