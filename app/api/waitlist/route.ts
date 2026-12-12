import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { requireAcceptedSubmission } from '@/lib/submission'

const waitlistSchema = z.object({
    email: z.string().email().max(320),
    company: z.string().trim().min(2).max(200),
    spend: z.string().min(1).max(100),
    platforms: z.array(z.string().min(1).max(100)).min(1).max(10),
    role: z.string().min(1).max(100),
    otherRole: z.string().trim().max(200).optional(),
}).refine(data => data.role !== 'Other' || Boolean(data.otherRole))

export async function POST(request: NextRequest) {
    let input: unknown
    try {
        input = await request.json()
    } catch {
        return NextResponse.json({ success: false }, { status: 400 })
    }
    const parsed = waitlistSchema.safeParse(input)
    if (!parsed.success) return NextResponse.json({ success: false }, { status: 400 })

    const endpoint = process.env.GOOGLE_SHEETS_ENDPOINT
    if (!endpoint) return NextResponse.json({ success: false }, { status: 500 })

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // 'assignment' is the existing upstream discriminator; do not change its routing.
            body: JSON.stringify({ ...parsed.data, type: 'assignment', createdAt: new Date().toISOString() }),
            cache: 'no-store',
            signal: AbortSignal.timeout(15000),
        })
        await requireAcceptedSubmission(response)
        return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } })
    } catch {
        // Do not log subscriber payloads, private endpoint URLs, or upstream response bodies.
        return NextResponse.json({ success: false }, { status: 502 })
    }
}
