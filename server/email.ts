// Resend email service for magic links

import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  // First try direct environment variable (user-provided secret)
  if (process.env.RESEND_API_KEY) {
    return { 
      apiKey: process.env.RESEND_API_KEY, 
      fromEmail: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev' 
    };
  }

  // Fallback to Replit Connectors API
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken || !hostname) {
    throw new Error('RESEND_API_KEY not set and Replit Connectors not available');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return { apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email };
}

export async function getResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail
  };
}

export async function sendMagicLinkEmail(email: string, token: string, baseUrl: string) {
  const { client, fromEmail } = await getResendClient();
  
  const magicLink = `${baseUrl}/api/auth/verify?token=${token}`;
  
  // Always use resend.dev sender until custom domain is verified
  // This ensures emails work during initial setup
  const senderEmail = 'LaunchPadia <onboarding@resend.dev>';
  
  const { data, error } = await client.emails.send({
    from: senderEmail,
    to: email,
    subject: 'Log in to LaunchPadia',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #0a0a0a; margin: 0; padding: 40px 20px;">
          <div style="max-width: 480px; margin: 0 auto; background-color: #1a1a1a; border-radius: 16px; padding: 40px; border: 1px solid rgba(255,255,255,0.1);">
            <div style="text-align: center; margin-bottom: 32px;">
              <div style="display: inline-flex; align-items: center; gap: 8px;">
                <div style="width: 32px; height: 32px; background: linear-gradient(135deg, #a855f7, #6366f1); border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px;">L</div>
                <span style="font-size: 20px; font-weight: bold; color: white;">LaunchPadia</span>
              </div>
            </div>
            
            <h1 style="color: white; font-size: 24px; text-align: center; margin: 0 0 16px;">Log in to LaunchPadia</h1>
            
            <p style="color: #a1a1aa; font-size: 16px; text-align: center; line-height: 1.6; margin: 0 0 32px;">
              Click the button below to log in to your LaunchPadia account. This link will expire in 15 minutes.
            </p>
            
            <div style="text-align: center; margin-bottom: 32px;">
              <a href="${magicLink}" style="display: inline-block; background: linear-gradient(135deg, #a855f7, #6366f1); color: white; text-decoration: none; padding: 14px 32px; border-radius: 9999px; font-weight: 600; font-size: 16px;">
                Log in to LaunchPadia
              </a>
            </div>
            
            <p style="color: #71717a; font-size: 14px; text-align: center; margin: 0 0 16px;">
              Or copy and paste this link into your browser:
            </p>
            
            <p style="color: #a855f7; font-size: 12px; text-align: center; word-break: break-all; margin: 0 0 32px; background: rgba(168, 85, 247, 0.1); padding: 12px; border-radius: 8px;">
              ${magicLink}
            </p>
            
            <p style="color: #52525b; font-size: 12px; text-align: center; margin: 0;">
              If you didn't request this email, you can safely ignore it.
            </p>
          </div>
          
          <p style="color: #52525b; font-size: 12px; text-align: center; margin-top: 24px;">
            LaunchPadia - AI Growth OS for D2C Brands
          </p>
        </body>
      </html>
    `,
  });

  if (error) {
    console.error('Failed to send magic link email:', error);
    throw new Error('Failed to send login email');
  }

  return data;
}
