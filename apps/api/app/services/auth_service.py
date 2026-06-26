from datetime import UTC, datetime, timedelta

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import create_access_token, create_url_safe_token, hash_password, hash_token, verify_password
from app.repositories.user_repository import UserRepository
from app.schemas.auth import (
    LoginRequest,
    MessageResponse,
    RegisterRequest,
    RegisterResponse,
    ResendVerificationRequest,
    TokenResponse,
    UserResponse,
    VerifyEmailRequest,
)
from app.services.email_service import EmailService


class AuthService:
    def __init__(self, db: Session) -> None:
        self.users = UserRepository(db)
        self.email = EmailService()

    def register(self, payload: RegisterRequest) -> RegisterResponse:
        existing_user = self.users.get_by_email(payload.email)
        if existing_user:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email is already registered.")

        token = create_url_safe_token()
        verification_url = f"{settings.web_url}/verify-email?token={token}"
        user = self.users.create(
            name=payload.name,
            email=payload.email,
            password_hash=hash_password(payload.password),
            verification_token_hash=hash_token(token),
            verification_expires_at=self._verification_expires_at(),
            is_email_verified=not settings.require_email_verification,
        )
        if settings.require_email_verification:
            self.email.send_verification_email(to_email=user.email, name=user.name, token=token)
        return RegisterResponse(
            user=self._to_user_response(user),
            message=self._registration_message(),
            dev_verification_url=self._dev_verification_url(verification_url),
        )

    def login(self, payload: LoginRequest) -> TokenResponse:
        user = self.users.get_by_email(payload.email)
        if not user or not verify_password(payload.password, user.password_hash):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password.")
        if settings.require_email_verification and not user.is_email_verified:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Verify your email before signing in.")

        token = create_access_token(str(user.id), {"role": user.role})
        return TokenResponse(access_token=token)

    def verify_email(self, payload: VerifyEmailRequest) -> MessageResponse:
        user = self.users.get_by_verification_token_hash(hash_token(payload.token))
        if not user:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid verification token.")
        if user.is_email_verified:
            return MessageResponse(message="Email is already verified.")
        if not user.email_verification_expires_at or self._as_aware_utc(user.email_verification_expires_at) < datetime.now(UTC):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Verification token has expired.")

        user.is_email_verified = True
        user.email_verified_at = datetime.now(UTC)
        user.email_verification_token_hash = None
        user.email_verification_expires_at = None
        self.users.save(user)
        return MessageResponse(message="Email verified. You can now sign in.")

    def resend_verification(self, payload: ResendVerificationRequest) -> MessageResponse:
        user = self.users.get_by_email(payload.email)
        if not user:
            return MessageResponse(message="If an account exists, a verification email has been sent.")
        if user.is_email_verified:
            return MessageResponse(message="Email is already verified.")

        token = create_url_safe_token()
        user.email_verification_token_hash = hash_token(token)
        user.email_verification_expires_at = self._verification_expires_at()
        self.users.save(user)
        self.email.send_verification_email(to_email=user.email, name=user.name, token=token)
        return MessageResponse(message="Verification email sent.")

    def _verification_expires_at(self) -> datetime:
        return datetime.now(UTC) + timedelta(minutes=settings.email_verification_expire_minutes)

    def _to_user_response(self, user) -> UserResponse:
        return UserResponse(
            id=str(user.id),
            name=user.name,
            email=user.email,
            role=user.role,
            is_email_verified=user.is_email_verified,
        )

    def _registration_message(self) -> str:
        if settings.require_email_verification:
            return "Account created. Check your email to verify your account before signing in."
        return "Account created. You can sign in now."

    def _dev_verification_url(self, verification_url: str) -> str | None:
        if settings.require_email_verification and settings.expose_dev_verification_link and not settings.smtp_host:
            return verification_url
        return None

    def _as_aware_utc(self, value: datetime) -> datetime:
        if value.tzinfo is None:
            return value.replace(tzinfo=UTC)
        return value.astimezone(UTC)
