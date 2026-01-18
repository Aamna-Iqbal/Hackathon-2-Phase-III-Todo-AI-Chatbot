from fastapi import Depends
from sqlmodel import Session
from ..database import get_session
from ..utils.auth import get_current_user


# Common dependencies that can be reused across the application
SessionDep = Depends(get_session)
CurrentUserDep = Depends(get_current_user)