from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path


def api_root(_request):
    return JsonResponse(
        {
            "status": "ok",
            "service": "Kaviya C Portfolio API",
            "endpoints": {"health": "/api/health/", "contact": "/api/contact/"},
        }
    )


urlpatterns = [
    path("", api_root, name="api-root"),
    path("admin/", admin.site.urls),
    path("api/", include("portfolio_api.urls")),
]
