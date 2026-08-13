from django.urls import path 
from .views.register_view import register 
from .views.login_view import login
from .views.course_view import create_course

urlpatterns = [
    path("register/",register,name="register"),
    path("login/",login,name="login"), 
    path("create-course/",create_course,name="create-course")
]
