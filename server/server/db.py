from mongoengine import connect

connect(
    db="login_db",
    host="mongodb://localhost:27017/login_db"
)