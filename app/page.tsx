import Dashboard from '@/components/dashboard';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { secureMode, validateSession } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export default async function Home() {
  if (secureMode()) {
    const token = (await cookies()).get('lockin_session')?.value;
    const valid = await validateSession(token).catch(() => false);
    if (!valid) redirect('/unlock');
  }
  return <Dashboard />;
}
