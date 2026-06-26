from email.message import EmailMessage
import smtplib

from app.core.config import settings


class EmailService:
    def send_verification_email(self, *, to_email: str, name: str, token: str) -> None:
        verification_url = f"{settings.web_url}/verify-email?token={token}"
        subject = "Verify your CodePilot AI email"
        body = (
            f"Hi {name},\n\n"
            "Welcome to CodePilot AI. Verify your email address to activate your account:\n"
            f"{verification_url}\n\n"
            "This link expires soon. If you did not create this account, you can ignore this email.\n"
        )

        if not settings.smtp_host:
            print(f"[email-dev] Verification email for {to_email}: {verification_url}")
            return

        message = EmailMessage()
        message["Subject"] = subject
        message["From"] = settings.smtp_from_email
        message["To"] = to_email
        message.set_content(body)

        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as smtp:
            if settings.smtp_use_tls:
                smtp.starttls()
            if settings.smtp_username:
                smtp.login(settings.smtp_username, settings.smtp_password)
            smtp.send_message(message)
