from fastapi import FastAPI, Header
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# ---------------- CORS ----------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING_URL = "http://localhost:8081"
NODE_URL = "http://localhost:5000"

# ---------------- SIGNUP ----------------

@app.post("/signup")
def signup(user: dict):

    response = requests.post(
        f"{SPRING_URL}/auth/signup",
        json=user
    )

    return {
        "status": response.status_code,
        "body": response.text
    }

# ---------------- LOGIN ----------------

@app.post("/login")
def login(user: dict):

    response = requests.post(
        f"{SPRING_URL}/auth/login",
        json=user
    )

    return response.text

# ---------------- GET EVENTS ----------------

@app.get("/events")
def get_events(
    authorization: str = Header(None)
):

    headers = {}

    if authorization:
        headers["Authorization"] = authorization

    response = requests.get(
        f"{SPRING_URL}/events",
        headers=headers
    )

    return response.json()

# ---------------- ADD EVENT ----------------

@app.post("/events")
def add_event(
    event: dict,
    authorization: str = Header(None)
):

    headers = {}

    if authorization:
        headers["Authorization"] = authorization

    response = requests.post(
        f"{SPRING_URL}/events",
        json=event,
        headers=headers
    )

    return response.json()

# ---------------- UPDATE EVENT ----------------

@app.put("/events/{id}")
def update_event(
    id: int,
    event: dict,
    authorization: str = Header(None)
):

    headers = {}

    if authorization:
        headers["Authorization"] = authorization

    response = requests.put(
        f"{SPRING_URL}/events/{id}",
        json=event,
        headers=headers
    )

    return response.json()

# ---------------- DELETE EVENT ----------------

@app.delete("/events/{id}")
def delete_event(
    id: int,
    authorization: str = Header(None)
):

    headers = {}

    if authorization:
        headers["Authorization"] = authorization

    response = requests.delete(
        f"{SPRING_URL}/events/{id}",
        headers=headers
    )

    return response.text

# ---------------- REGISTRATION ----------------

@app.post("/registration")
def registration(
    data: dict,
    authorization: str = Header(None)
):

    headers = {}

    if authorization:
        headers["Authorization"] = authorization

    response = requests.post(
        f"{SPRING_URL}/registration",
        json=data,
        headers=headers
    )

    print("STATUS =", response.status_code)
    print("BODY =", response.text)

    return {
        "status": response.status_code,
        "body": response.text
    }

# ---------------- SAVE SESSION ----------------

@app.post("/session")
def save_session(data: dict):

    response = requests.post(
        f"{SPRING_URL}/session",
        json=data
    )

    return response.json()

# ---------------- GET SESSION ----------------

@app.get("/session/{id}")
def get_session(id: str):

    response = requests.get(
        f"{SPRING_URL}/session/{id}"
    )

    return response.json()

# ---------------- NODE JS HELP API ----------------

@app.get("/help")
def get_help():

    response = requests.get(
        f"{NODE_URL}/help"
    )

    return response.json()