import { NextApiRequest, NextApiResponse } from 'next';
import { NextRequest, NextResponse } from 'next/server';

type ApiHandler = (req: NextRequest, context: any) => Promise<NextResponse> | NextResponse;

export function withAdminAuth(handler: ApiHandler) {
  return async (req: NextRequest, context: any) => {
    const authorization = req.headers.get('Authorization');
    if (authorization !== 'Bearer ADMIN_TOKEN') {
      return new NextResponse(
        JSON.stringify({ message: "Forbidden: Access is restricted to administrators." }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }
    return handler(req, context);
  };
}