'use client';

import { useState, useCallback } from 'react';
import { saveAnniversary } from '@/lib/actions';
import { useToast } from './ToastProvider';
import { StarSticker, HeartSticker } from './KawaiiStickers';

export default function AnniversaryForm({ onSuccess }: { onSuccess?: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = useCallback(async (formData: FormData) => {
    const title = formData.get('title') as string;
    const eventDate = formData.get('event_date') as string;

    if (!title) {
      showToast('请输入纪念日名称～ 💕', 'error');
      return;
    }
    if (!eventDate) {
      showToast('请选择日期～ 📅', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await saveAnniversary(formData);
      showToast('纪念日添加成功啦！ 🎉', 'success');
      onSuccess?.();
    } catch (error) {
      console.error(error);
      showToast('哎呀，出错了... 🥺', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }, [showToast, onSuccess]);

  return (
    <form action={handleSubmit} className="space-y-6 relative">
      <div className="absolute -top-4 -right-4 opacity-50 pointer-events-none rotate-12">
        <StarSticker size={40} />
      </div>
      
      <div className="space-y-3">
        <label className="block text-sm font-bold text-gray-700 ml-1">
          纪念日名称
        </label>
        <input
          name="title"
          type="text"
          placeholder="例如：在一起一周年"
          required
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-black focus:outline-none transition-all duration-200 text-sm"
        />
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-bold text-gray-700 ml-1">
          日期
        </label>
        <input
          name="event_date"
          type="date"
          required
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-black focus:outline-none transition-all duration-200 text-sm"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black text-white py-3.5 rounded-xl font-bold text-sm hover:bg-gray-800 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 shadow-[4px_4px_0_rgba(0,0,0,0.2)]"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⏳</span> 保存中...
            </span>
          ) : (
            <>
              <HeartSticker size={16} />
              添加纪念日
            </>
          )}
        </button>
      </div>
    </form>
  );
}
