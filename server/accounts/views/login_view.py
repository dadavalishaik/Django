import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from ..models import User


@csrf_exempt
def login(request):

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

    user = User.objects(
        username=username,
        password=password
    ).first()

    if not user:
        return JsonResponse(
            {
                "success": False,
                "message": "Invalid Username or Password"
            },
            status=401
        )

    return JsonResponse(
        {
            "success": True,
            "message": " Successful",
            "username": user.username
        }
    )