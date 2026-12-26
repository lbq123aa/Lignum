import { supabase } from '@/db/supabase';
import type { DownloadRow, FeedbackInsert } from '@/types/types';

/** 读取全部下载项（最新优先，其次按更新时间倒序） */
export async function getDownloads(): Promise<DownloadRow[]> {
  const { data, error } = await supabase
    .from('downloads')
    .select('*')
    .order('is_latest', { ascending: false })
    .order('updated_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('getDownloads error:', error.message);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

/** 提交用户反馈，返回错误信息（成功为 null） */
export async function submitFeedback(
  payload: FeedbackInsert,
): Promise<{ error: string | null }> {
  const cleaned = {
    contact_name: (payload.contact_name ?? '').trim(),
    contact_info: (payload.contact_info ?? '').trim(),
    content: (payload.content ?? '').trim(),
  };

  const { error } = await supabase.from('feedback').insert(cleaned);

  if (error) {
    console.error('submitFeedback error:', error.message);
    return { error: error.message };
  }
  return { error: null };
}
