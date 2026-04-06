import { revalidateTag } from 'next/cache';
import { type NextRequest, NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

export async function POST(req: NextRequest) {
  try {
    const { body, isValidSignature } = await parseBody<{ _type: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      const message = 'Invalid signature';
      console.log(message);
      return new Response(message, { status: 401 });
    }

    if (!body?._type) {
      const message = 'Bad Request: Missing _type';
      console.log(message);
      return new Response(message, { status: 400 });
    }

    console.log(`Revalidating document type: ${body._type}`);

    // Revalidate tags based on document type
    if (body._type === 'project') {
      revalidateTag('projects', { expire: 0 });
    } else if (body._type === 'blog') {
      revalidateTag('blogs', { expire: 0 });
    } else if (body._type === 'brand') {
      revalidateTag('brands', { expire: 0 });
    } else if (body._type === 'teamMember') {
      revalidateTag('team', { expire: 0 });
    }

    return NextResponse.json({ 
      revalidated: true, 
      now: Date.now(), 
      type: body._type 
    });
  } catch (err: any) {
    console.error('Revalidation error:', err);
    return new Response(err.message, { status: 500 });
  }
}
