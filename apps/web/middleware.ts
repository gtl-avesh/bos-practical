import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl;
    console.log('MAINTENANCE_MODE', process.env.MAINTENANCE_MODE)
    const maintenanceMode = process.env.MAINTENANCE_MODE === 'true';
    const bypassKey = process.env.MAINTENANCE_BYPASS_KEY;
    const allowedIps = process.env.MAINTENANCE_ALLOWED_IPS?.split(',').map(ip => ip.trim()).filter(Boolean) || [];

    // @ts-ignore - 'ip' exists in Next.js runtime but might not be in types depending on config
    const rawIp = request.ip || request.headers.get('x-forwarded-for')?.split(',')[0] || request.headers.get('x-real-ip') || '';

    // Normalize localhost IPv6 to IPv4
    const clientIp = rawIp.trim();
    console.log("clientIp", clientIp);
    const hasBypassCookie = request.cookies.get('MAINTENANCE_BYPASS')?.value === 'true';
    const providedBypassKey = searchParams.get('bypass_key');

    // 1. Check for IP Whitelist
    const isIpAllowed = allowedIps.length > 0 && allowedIps.some(ip => clientIp.includes(ip));
    console.log('ip',isIpAllowed)
    // 2. Check for Bypass Key in URL
    if (providedBypassKey && providedBypassKey === bypassKey) {
        const response = NextResponse.redirect(new URL(pathname, request.url));
        response.cookies.set('MAINTENANCE_BYPASS', 'true', {
            maxAge: 60 * 60 * 24, // 24 hours
            path: '/',
        });
        return response;
    }
    console.log('ip',isIpAllowed)

    if (maintenanceMode) {
        // 3. Allow access if UI assets, maintenance page, IP is allowed, or cookie is present
        if (
            pathname === '/maintenance' ||
            pathname.startsWith('/_next') ||
            pathname.includes('.') ||
            isIpAllowed ||
            hasBypassCookie
        ) {
            return NextResponse.next();
        }

        // Redirect to /maintenance
        const url = request.nextUrl.clone();
        url.pathname = '/maintenance';
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
