import { createClient } from '@supabase/supabase-js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getSupabase() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false } })
}

async function sendNotificationEmail({ name, email, message }) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL_TO
  const from = process.env.CONTACT_EMAIL_FROM
  if (!apiKey || !to || !from) return

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Resend API error ${res.status}: ${body}`)
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const { name, email, message, company } = body

  // Honeypot — hidden field that only bots fill in. Pretend success, do nothing.
  if (company) {
    return res.status(200).json({ ok: true })
  }

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !EMAIL_RE.test(email) ||
    typeof message !== 'string' || !message.trim()
  ) {
    return res.status(400).json({ error: 'Please provide a valid name, email, and message.' })
  }

  if (name.length > 200 || email.length > 200 || message.length > 5000) {
    return res.status(400).json({ error: 'One of the fields is too long.' })
  }

  const supabase = getSupabase()
  if (!supabase) {
    console.error('Supabase env vars are not configured.')
    return res.status(500).json({ error: 'Server is not configured yet. Please email me directly.' })
  }

  const { error: dbError } = await supabase.from('enquiries').insert({
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  })

  if (dbError) {
    console.error('Supabase insert failed:', dbError)
    return res.status(500).json({ error: 'Something went wrong saving your message. Please try again.' })
  }

  try {
    await sendNotificationEmail({ name: name.trim(), email: email.trim(), message: message.trim() })
  } catch (emailError) {
    // The enquiry is already saved — a failed notification email shouldn't fail the request.
    console.error('Notification email failed:', emailError)
  }

  return res.status(200).json({ ok: true })
}
