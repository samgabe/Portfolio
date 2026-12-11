export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  if (!body || !body.name || !body.email || !body.message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields: name, email, and message are required.'
    })
  }

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(body.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address.'
    })
  }

  const resendApiKey = config.resendApiKey || process.env.NUXT_RESEND_API_KEY || process.env.RESEND_API_KEY

  if (!resendApiKey) {
    console.warn('[Contact API] NUXT_RESEND_API_KEY is not set. Logging submission to console:')
    console.log(`[Contact API] From: ${body.name} <${body.email}> | Subject: ${body.subject || 'General'} | Message: ${body.message}`)
    return {
      success: true,
      message: 'Thank you! Your message has been received.'
    }
  }

  try {
    const toEmail = config.toEmail || 'sam@sambuilds.co.ke'

    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: {
        from: 'Sam Dev Builds <contact@sambuilds.co.ke>',
        to: [toEmail],
        reply_to: body.email,
        subject: `[Portfolio Inquiry] ${body.subject || 'New Message'} from ${body.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #0ea5e9;">New Portfolio Contact Message</h2>
            <p><strong>Name:</strong> ${body.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${body.email}">${body.email}</a></p>
            <p><strong>Subject:</strong> ${body.subject || 'General'}</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
            <p><strong>Message:</strong></p>
            <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #0ea5e9; border-radius: 4px; white-space: pre-wrap;">${body.message}</div>
          </div>
        `
      }
    })

    return {
      success: true,
      message: 'Thank you! Your message has been sent to my inbox. I will get back to you within 24 hours.'
    }
  } catch (err) {
    console.error('[Resend API Error]', err)
    throw createError({
      statusCode: 500,
      statusMessage: err.data?.message || err.message || 'Failed to send email via Resend.'
    })
  }
})
