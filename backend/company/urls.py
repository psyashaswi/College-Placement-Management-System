from django.urls import path
from .views import (
    register_company,
    login_company,
    post_job,
    view_jobs,
    get_jobs,
    apply_job,
    view_applicants,
    applied_companies,
    update_application_status,
    delete_job,
    update_job
)

urlpatterns = [
    path("register/", register_company),
    path("login/", login_company),
    path("post-job/", post_job),

    # Jobs
    path("jobs/<int:company_id>/", view_jobs),
    path("jobs/", get_jobs),

    # Apply job
    path("apply-job/", apply_job),

    # Applicants
    path("view-applicants/<int:company_id>/", view_applicants),

    # Student applied companies
    path("applied-companies/<int:student_id>/", applied_companies),

    #  UPDATE STATUS API (IMPORTANT)
    path("update-status/", update_application_status),

    path("delete-job/<int:job_id>/", delete_job),

    path("update-job/<int:job_id>/", update_job),
]
