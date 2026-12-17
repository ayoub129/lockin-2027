import {NextRequest,NextResponse} from 'next/server';
import {createSession,secureMode} from '@/lib/auth';
export async function POST(req:NextRequest){
 if(!secureMode())return NextResponse.json({error:'Set APP_ACCESS_PASSWORD and SESSION_SECRET in Vercel first.'},{status:503});
 const origin=req.headers.get('origin');if(origin && origin!==req.nextUrl.origin)return NextResponse.json({error:'Origin denied'},{status:403});
 const body=await req.json().catch(()=>({}));const password=String(body.password||'');
 if(!password || password!==process.env.APP_ACCESS_PASSWORD)return NextResponse.json({error:'Incorrect password'},{status:401});
 const res=NextResponse.json({ok:true});res.cookies.set('lockin_session',await createSession(),{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:30*24*3600});return res;
}