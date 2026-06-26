# SMTP Configuration

CodePilot AI requires email verification before sign in. SMTP credentials are read from environment variables.

## Required Variables

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=your-username
SMTP_PASSWORD=your-password
SMTP_FROM_EMAIL=noreply@yourdomain.com
SMTP_USE_TLS=true
```

## Local Development

If `SMTP_HOST` is empty, the backend writes the verification URL to the API server console. The frontend does not expose a development verification button.

## Gmail Notes

For Gmail, enable two-step verification and create an app password. Use that app password as `SMTP_PASSWORD`.
