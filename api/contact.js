import nodemailer from 'nodemailer'

const recipient = 'vallategowthamp@gmail.com'
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'Method not allowed' })
  }

  if (!request.headers['content-type']?.toLowerCase().startsWith('application/json')) {
    return response.status(415).json({ error: 'Expected JSON' })
  }

  const { name, email, message, website } = request.body ?? {}
  if (website) return response.status(200).json({ ok: true })

  const cleanName = typeof name === 'string' ? name.trim() : ''
  const cleanEmail = typeof email === 'string' ? email.trim() : ''
  const cleanMessage = typeof message === 'string' ? message.trim() : ''

  if (
    !cleanName || cleanName.length > 100 || /[\r\n]/.test(cleanName) ||
    !emailPattern.test(cleanEmail) || cleanEmail.length > 254 ||
    cleanMessage.length < 10 || cleanMessage.length > 5000
  ) {
    return response.status(400).json({ error: 'Please check the form fields' })
  }

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) {
    console.error('Contact email is not configured')
    return response.status(503).json({ error: 'Email is unavailable' })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass: pass.replace(/\s/g, '') },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    })

    await transporter.sendMail({
      from: user,
      to: recipient,
      replyTo: { name: cleanName, address: cleanEmail },
      subject: `Portfolio contact from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
    })
    return response.status(200).json({ ok: true })
  } catch (error) {
    console.error('Contact email delivery failed:', error)
    return response.status(502).json({ error: 'Message could not be sent' })
  }
}
