from sqlalchemy.orm import Session

from app.models.user import User
from app.repositories.project_repository import ProjectRepository
from app.schemas.project import ProjectCreate, ProjectResponse


class ProjectService:
    def __init__(self, db: Session) -> None:
        self.projects = ProjectRepository(db)

    def list_projects(self, user: User) -> list[ProjectResponse]:
        return [
            ProjectResponse(id=str(project.id), name=project.name, description=project.description)
            for project in self.projects.list_for_user(user.id)
        ]

    def create_project(self, user: User, payload: ProjectCreate) -> ProjectResponse:
        project = self.projects.create(owner_id=user.id, name=payload.name, description=payload.description)
        return ProjectResponse(id=str(project.id), name=project.name, description=project.description)
