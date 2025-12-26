import { NextRequest, NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { name, email, message } = await request.json()

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Here you would typically:
    // 1. Send an email using EmailJS or another service
    // 2. Store the message in a database
    // 3. Send a confirmation email to the user

    // For now, we'll just log it and return success
    console.log('Contact form submission:', { name, email, message })

    // You can integrate EmailJS here:
    // const emailResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     service_id: process.env.EMAILJS_SERVICE_ID,
    //     template_id: process.env.EMAILJS_TEMPLATE_ID,
    //     user_id: process.env.EMAILJS_USER_ID,
    //     template_params: { name, email, message },
    //   }),
    // })

    return NextResponse.json({ success: true, message: 'Email sent successfully' })
  } catch (error) {
    console.error('Error in contact endpoint:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
