from mongoengine import Document,StringField,DateTimeField
from datetime import datetime

class User(Document):
    username = StringField(required = True,unique = True)
    password = StringField(required = True)

class Course(Document):
    course_name = StringField(required=True)
    description = StringField(required=True)
    timestamp = DateTimeField(default=datetime.utcnow)
    meta = {
        "collection": "courses"
    }