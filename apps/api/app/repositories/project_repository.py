from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.project import Project


class ProjectRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list_for_user(self, owner_id: UUID) -> list[Project]:
        return list(self.db.scalars(select(Project).where(Project.owner_id == owner_id).order_by(Project.updated_at.desc())))

    def create(self, *, owner_id: UUID, name: str, description: str | None) -> Project:
        project = Project(owner_id=owner_id, name=name, description=description)
        self.db.add(project)
        self.db.commit()
        self.db.refresh(project)
        return project
