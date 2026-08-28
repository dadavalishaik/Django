from django.urls import path 
from .views.register_view import register 
from .views.login_view import login
from .views.course_view import create_course
from .views.course_view import get_courses

urlpatterns = [
    path("register/",register,name="register"),
    path("login/",login,name="login"), 
    path("create-course/",create_course,name="create-course"),
    path("get-course/",get_courses,name="get-course")
]
