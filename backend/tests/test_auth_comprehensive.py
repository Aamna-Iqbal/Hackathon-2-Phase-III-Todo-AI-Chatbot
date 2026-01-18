import pytest
from fastapi.testclient import TestClient
from sqlmodel import SQLModel, create_engine, Session
from sqlmodel.pool import StaticPool
from app.main import app
from app.database import get_session
from app.models.user import User


@pytest.fixture(name="session")
def session_fixture():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    SQLModel.metadata.create_all(bind=engine)
    with Session(engine) as session:
        yield session


@pytest.fixture(name="client")
def client_fixture(session):
    def get_session_override():
        return session

    app.dependency_overrides[get_session] = get_session_override
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()


def test_register_user(client: TestClient):
    """Test user registration"""
    user_data = {
        "email": "testuser@example.com",
        "password": "testpassword"
    }
    response = client.post("/api/auth/register", json=user_data)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == user_data["email"]
    assert "id" in data


def test_login_user(client: TestClient, session: Session):
    """Test user login"""
    # First register a user
    user_data = {
        "email": "loginuser@example.com",
        "password": "loginpassword"
    }
    client.post("/api/auth/register", json=user_data)
    
    # Then try to login
    login_data = {
        "email": "loginuser@example.com",
        "password": "loginpassword"
    }
    response = client.post("/api/auth/login", json=login_data)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_get_current_user(client: TestClient, session: Session):
    """Test getting current user info (will fail without valid token)"""
    # This test will fail because we don't have a valid token
    # In a real scenario, we would need to mock the authentication
    response = client.get("/api/auth/me")
    # Expecting 401 Unauthorized since no token is provided
    assert response.status_code == 401