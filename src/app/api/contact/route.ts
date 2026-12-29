// ============================================
// POST /api/contact — Contact Form Submission
// ============================================

import { type NextRequest, NextResponse } from 'next/server';

import { sendContactEmail } from '@/lib/email';
import {
  contactSubmissionSchema,
  type ContactSubmission,
} from '@/lib/validations/forms';
import type { ApiResponse } from '@/types/api';

export async function POST(
  req: NextRequest
): Promise<NextResponse<ApiResponse<ContactSubmission>>> {
  try {
    // Step 1: Parse and validate input with Zod
    const body: unknown = await req.json();
    const result = contactSubmissionSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid form data. Please check your inputs.',
          code: 'VALIDATION_ERROR',
        },
        { status: 400 }
      );
    }

    const data = result.data;

    // Step 2: Email the submission. This throws if it was not accepted, so the
    // visitor never sees a success message for a lead that was lost.
    await sendContactEmail(data);

    // Step 3: Return consistent success shape
    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('[API /contact]', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit form. Please try again.',
        code: 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}
