import { createClient } from '@supabase/supabase-js';
import type { Certificate } from '../types';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)
  ? createClient(url,key,{auth:{flowType:'pkce',detectSessionInUrl:location.pathname === '/admin'}})
  : null;

export async function published(): Promise<Certificate[]> {
  if (!supabase) return [];
  const {data,error} = await supabase.from('certificates')
    .select('id,title,issuer,issue_date,category,skills,verification_url,file_url')
    .order('featured',{ascending:false}).order('issue_date',{ascending:false}).limit(100);
  if (error || !data) throw new Error('Certificate service unavailable');
  const prefix = url+'/storage/v1/object/public/certificate_files/certificates/';
  return data.filter(row => typeof row.file_url === 'string' && row.file_url.startsWith(prefix)
    && /^[\w-]+\.(png|jpg|webp|pdf)$/.test(row.file_url.slice(prefix.length)))
    .map(row => ({
      id:String(row.id), title:row.title, organization:row.issuer, year:row.issue_date.slice(0,4),
      subtitle:row.category, skillsDemonstrated:row.skills, pdf:row.file_url,
      image:row.file_url.endsWith('.pdf') ? '/pdf.svg' : row.file_url,
      verificationUrl:/^https:\/\//i.test(row.verification_url) ? row.verification_url : undefined
    }));
}
