from django.urls import path
from .views import register_student, login_student, upload_resume, edit_profile,upload_profile_photo

urlpatterns = [
    path('register/', register_student),
    path('login/', login_student),
    path('upload-resume/', upload_resume),
    path('edit-profile/', edit_profile),
    path('upload-profile-photo/', upload_profile_photo),
]