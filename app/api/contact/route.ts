import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { SUBJECT_LABELS } from '@/lib/contact'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Invalid email address'),
  subject: z.enum(['classes', 'private', 'events'], {
    errorMap: () => ({ message: 'Please select a topic' }),
  }),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Invalid form data' },
        { status: 400 }
      )
    }

    const { name, email, subject, message } = parsed.data
    const apiKey = process.env.RESEND_API_KEY

    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service is not configured. Please try again later.' },
        { status: 503 }
      )
    }

    const resend = new Resend(apiKey)
    const toEmail = process.env.CONTACT_TO_EMAIL ?? 'yogawithmahaofficial@gmail.com'
    const fromEmail = process.env.RESEND_FROM_EMAIL ?? 'Yoga with Maha <onboarding@resend.dev>'
    const subjectLabel = SUBJECT_LABELS[subject] ?? subject

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Yoga with Maha] ${subjectLabel} — ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
          <h2 style="color: #6A0DAD; margin-bottom: 8px;">New Contact Form Message</h2>
          <p style="color: #626B79; margin-top: 0;">A visitor submitted the contact form on yogawithmaha.com</p>
          <table style="width: 100%; border-collapse: collapse; margin: 24px 0;">
            <tr>
              <td style="padding: 8px 0; color: #626B79; width: 100px;">Name</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #626B79;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #6A0DAD;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #626B79;">Topic</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(subjectLabel)}</td>
            </tr>
          </table>
          <div style="background: #E7E4FB; border-radius: 12px; padding: 16px 20px;">
            <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; color: #6A0DAD; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send message. Please try again or contact us directly on WhatsApp.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    )
  }
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
