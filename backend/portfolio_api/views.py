from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import ContactMessageSerializer


@api_view(["GET"])
def health_check(request):
    """Lightweight health check endpoint for the portfolio API."""
    return Response({"status": "ok", "service": "kaviya-portfolio-api"})


@api_view(["POST"])
def contact_create(request):
    """Validate and save a visitor's contact message to SQLite."""
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        instance = serializer.save()
        return Response(
            {
                "success": True,
                "message": "Thank you for reaching out! Your message has been received.",
                "data": ContactMessageSerializer(instance).data,
            },
            status=status.HTTP_201_CREATED,
        )
    return Response(
        {
            "success": False,
            "message": "Please check the highlighted fields and try again.",
            "errors": serializer.errors,
        },
        status=status.HTTP_400_BAD_REQUEST,
    )
