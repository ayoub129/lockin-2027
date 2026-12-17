import {NextRequest,NextResponse} from 'next/server';
import {validateSession} from './lib/auth';
export async function middleware(req:NextRequest){
  if(!process.env.APP_ACCESS_PASSWORD || !process.env.SESSION_SECRET)return NextResponse.next();
  const path=req.nextUrl.pathname;
  if(path==='/unlock'||path.startsWith('/api/auth/'))return NextResponse.next();
  const ok=await validateSession(req.cookies.get('lockin_session')?.value).catch(()=>false);
  if(ok)return NextResponse.next();
  if(path.startsWith('/api/'))return NextResponse.json({error:'Unauthorized'},{status:401});
  const url=req.nextUrl.clone();url.pathname='/unlock';url.search='';return NextResponse.redirect(url);
}
export const config={runtime:'nodejs',matcher:['/((?!_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest).*)']};