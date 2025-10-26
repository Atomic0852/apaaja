import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if the request is for admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Skip middleware for API routes
    if (request.nextUrl.pathname.startsWith('/api/')) {
      return NextResponse.next()
    }
    
    // For admin routes, we'll handle authentication in the layout component
    return NextResponse.next()
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
}
