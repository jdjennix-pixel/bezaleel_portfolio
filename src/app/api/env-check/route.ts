import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const hasSmtpPass = !!process.env.SMTP_PASS;

  return NextResponse.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    config: {
      sanity: {
        projectId: sanityProjectId || 'NOT_SET',
        dataset: sanityDataset || 'NOT_SET',
        isConfigured: !!sanityProjectId && !!sanityDataset,
      },
      smtp: {
        host: smtpHost || 'NOT_SET',
        user: smtpUser || 'NOT_SET',
        hasPass: hasSmtpPass,
        isConfigured: !!smtpHost && !!smtpUser && hasSmtpPass,
      }
    },
    process: {
      nodeVersion: process.version,
      envMode: process.env.NODE_ENV,
    }
  });
}
