from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import ContactMessage


class ContactAPITests(APITestCase):
    def test_health_endpoint(self):
        response = self.client.get(reverse("api-health"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "ok")

    def test_contact_create_valid(self):
        payload = {
            "name": "Recruiter Name",
            "email": "recruiter@example.com",
            "subject": "Software Developer Fresher Opportunity",
            "message": "Hi Kaviya, we reviewed your portfolio and would like to connect.",
        }
        response = self.client.post(reverse("api-contact"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["success"])
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(ContactMessage.objects.first().email, "recruiter@example.com")

    def test_contact_create_invalid(self):
        payload = {
            "name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "Short",
        }
        response = self.client.post(reverse("api-contact"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(response.data["success"])
        self.assertEqual(ContactMessage.objects.count(), 0)
