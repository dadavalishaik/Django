import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from ..models import Course

@csrf_exempt
def create_course(request):
    if request.method != "POST":
        return JsonResponse(
            {
                "success": False,
                "message": "Only POST request allowed"
            },
            status=405
        )
    try:
        data = json.loads(request.body)

        course_name = data.get("course_name")
        description = data.get("description")

        if not course_name or not description:
            return JsonResponse(
                {
                    "success": False,
                    "message": "Course name and description are required"
                },
                status=400
            )

        course = Course(
            course_name=course_name,
            description=description
        )

        course.save()

        return JsonResponse(
            {
                "success": True,
                "message": "Course created successfully",
                "course": {
                    "id": str(course.id),
                    "course_name": course.course_name,
                    "description": course.description,
                    "timestamp": course.timestamp.isoformat()
                }
            },
            status=201
        )

    except json.JSONDecodeError:
        return JsonResponse(
            {
                "success": False,
                "message": "Invalid JSON data"
            },
            status=400
        )

    except Exception as e:
        return JsonResponse(
            {
                "success": False,
                "message": str(e)
            },
            status=500
        )


@csrf_exempt
def get_courses(request):
    if request.method != "GET":
        return JsonResponse(
            {
                "success": False,
                "message": "Only GET request allowed"
            },
            status=405
        )

    try:
        courses = Course.objects.all().order_by("-timestamp")

        course_list = []

        for course in courses:
            course_list.append({
                "id": str(course.id),
                "course_name": course.course_name,
                "description": course.description,
                "timestamp": course.timestamp.isoformat()
            })

        return JsonResponse(
            {
                "success": True,
                "message": "Courses fetched successfully",
                "courses": course_list
            },
            status=200
        )

    except Exception as e:
        return JsonResponse(
            {
                "success": False,
                "message": str(e)
            },
            status=500
        )