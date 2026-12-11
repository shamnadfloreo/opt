import { NextRequest, NextResponse } from 'next/server';

interface EnquiryPayload {
  profession?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  interest?: string;
  message?: string;
  programme?: 'OPT' | 'PECS' | 'DIR' | 'GENERAL';
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EnquiryPayload;
    const profession = typeof body.profession === 'string' ? body.profession.trim() : '';
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const location = typeof body.location === 'string' ? body.location.trim() : '';
    const interest = typeof body.interest === 'string' ? body.interest.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const programme =
      body.programme === 'PECS'
        ? 'PECS'
        : body.programme === 'DIR'
          ? 'DIR'
          : body.programme === 'GENERAL'
            ? 'GEN'
            : 'OPT';

    if (!profession) {
      return NextResponse.json(
        { error: 'Please select your profession.' },
        { status: 400 }
      );
    }

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!phone || phone.replace(/\D/g, '').length < 7) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    if (!location) {
      return NextResponse.json(
        { error: 'Please enter your location.' },
        { status: 400 }
      );
    }

    if (!interest) {
      return NextResponse.json(
        { error: 'Please select a training programme of interest.' },
        { status: 400 }
      );
    }

    const referenceId = `FLR-${programme}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json({
      success: true,
      referenceId,
      profession,
      name,
      email,
      location,
      interest,
      messageLength: message.length,
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process enquiry request. Please try again.' },
      { status: 400 }
    );
  }
}
