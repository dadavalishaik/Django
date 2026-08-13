import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from ..models import User


@csrf_exempt
def register(request):

    if request.method != "POST":
        return JsonResponse(
            {
                "success": False,
                "message": "Only POST request allowed"
            },
            status=405
        )

    data = json.loads(request.body)

    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return JsonResponse(
            {
                "success": False,
                "message": "Username and Password are required"
            },
            status=400
        )

    existing_user = User.objects(username=username).first()

    if existing_user:
        return JsonResponse(
            {
                "success": False,
                "message": "Username already exists"
            },
            status=400
        )

    user = User(
        username=username,
        password=password
    )

    user.save()

    return JsonResponse(
        {
            "success": True,
            "message": "User registered successfully"
        },
        status=201
    )