from django.urls import path
from . import views
from .views import admin_login, view_students, view_companies, view_jobs, dashboard_stats

urlpatterns = [

    path("login/", views.admin_login),

    path("students/", views.view_students),

    path("companies/", views.view_companies),

    path("jobs/",views.view_jobs),

    path("dashboard-stats/", dashboard_stats),

]