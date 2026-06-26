from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.user import User


class UserRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_email(self, email: str) -> User | None:
        return self.db.scalar(select(User).where(User.email == email))

    def create(
        self,
        *,
        name: str,
        email: str,
        password_hash: str,
        verification_token_hash: str,
        verification_expires_at: datetime,
        is_email_verified: bool,
    ) -> User:
        user = User(
            name=name,
            email=email,
            password_hash=password_hash,
            email_verification_token_hash=verification_token_hash,
            email_verification_expires_at=verification_expires_at,
            is_email_verified=is_email_verified,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def get_by_verification_token_hash(self, token_hash: str) -> User | None:
        return self.db.scalar(select(User).where(User.email_verification_token_hash == token_hash))

    def save(self, user: User) -> User:
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user
