import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET(req: NextRequest) {
  const returnTo = req.nextUrl.searchParams.get('returnTo') || '/login'
  
  // Clear auth cookie
  cookies().delete('focusflow_token')
  
  const url = req.nextUrl.clone()
  url.pathname = returnTo
  url.search = ''
  
  return NextResponse.redirect(url)
}
