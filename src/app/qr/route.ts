import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEFAULT_TARGET = '/';

export function GET(request: NextRequest) {
  const configured = process.env.QR_REDIRECT_URL?.trim();
  const target = configured || DEFAULT_TARGET;
  const destination =
    target.startsWith('http://') || target.startsWith('https://')
      ? target
      : new URL(target, request.url);

  const response = NextResponse.redirect(destination, 307);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
