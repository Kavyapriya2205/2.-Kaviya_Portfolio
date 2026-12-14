from django.urls import path
from .views import contact_create, health_check

urlpatterns = [
    path("health/", health_check, name="api-health"),
    path("contact/", contact_create, name="api-contact"),
]
