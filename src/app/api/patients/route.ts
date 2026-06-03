import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import dbConnect from '@/lib/mongodb';
import Patient from '@/models/Patient';
import { calculateTriage } from '@/lib/triageLogic';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    // Calculate Triage automatically
    const { level, reasoning, translatedReasoning, clinicalSummary } = await calculateTriage(body);

    const patient = new Patient({
      ...body,
      triageLevel: level,
      triageReasoning: reasoning,
      translatedReasoning: translatedReasoning || null,
      clinicalSummary: clinicalSummary || null,
      status: 'waiting'
    });

    await patient.save();

    return NextResponse.json({ success: true, data: patient }, { status: 201 });
  } catch (error: unknown) {
    const err = error as Error;
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    }

    await dbConnect();
    // Sort by triage level (1 is most urgent) and then by creation time
    const patients = await Patient.find({}).sort({ triageLevel: 1, createdAt: 1 });
    return NextResponse.json({ success: true, data: patients }, { status: 200 });
  } catch (error: unknown) {
    const err = error as Error;
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
