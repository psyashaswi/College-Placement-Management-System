from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Company, Job, JobApplication
from placement.models import Student


# ---------------- COMPANY REGISTER ----------------
@api_view(['POST'])
def register_company(request):
    data = request.data

    try:
        Company.objects.create(
            company_name=data.get("company_name"),
            hr_name=data.get("hr_name"),
            email=data.get("email"),
            password=data.get("password"),
            phone=data.get("phone"),
            location=data.get("location")
        )

        return Response({
            "message": "Company Registered Successfully"
        })

    except Exception as e:
        return Response({
            "message": str(e)
        }, status=400)


# ---------------- COMPANY LOGIN ----------------
@api_view(['POST'])
def login_company(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:
        company = Company.objects.get(email=email, password=password)

        return Response({
            "message": "Login Successful",
            "company": {
                "id": company.id,
                "company_name": company.company_name,
                "hr_name": company.hr_name,
                "email": company.email,
                "phone": company.phone,
                "location": company.location
            }
        })

    except Company.DoesNotExist:
        return Response({
            "message": "Invalid Email or Password"
        }, status=400)


# ---------------- POST JOB ----------------
@api_view(['POST'])
def post_job(request):

    data = request.data

    try:
        company = Company.objects.get(id=data.get("company_id"))

        job = Job.objects.create(
            company=company,
            job_role=data.get("job_role"),
            package=data.get("package"),
            location=data.get("location"),
            experience=data.get("experience", "Fresher"),
            eligibility=data.get("eligibility"),
            last_date=data.get("last_date")
        )

        return Response({
            "message": "Job Posted Successfully",
            "job": {
                "id": job.id,
                "job_role": job.job_role,
                "package": job.package,
                "location": job.location,
                "experience": job.experience,
                "eligibility": job.eligibility,
                "last_date": job.last_date
            }
        })

    except Company.DoesNotExist:
        return Response({
            "message": "Company Not Found"
        }, status=404)


# ---------------- VIEW JOBS OF COMPANY ----------------
@api_view(['GET'])
def view_jobs(request, company_id):

    jobs = Job.objects.filter(company_id=company_id)

    job_list = []

    for job in jobs:
        job_list.append({
            "id": job.id,
            "job_role": job.job_role,
            "package": job.package,
            "location": job.location,
            "experience": job.experience,
            "eligibility": job.eligibility,
            "last_date": job.last_date
        })

    return Response(job_list)


# ---------------- GET ALL JOBS ----------------
@api_view(['GET'])
def get_jobs(request):

    jobs = Job.objects.all()

    data = []

    for job in jobs:
        data.append({
            "id": job.id,
            "company": job.company.company_name,
            "job_role": job.job_role,
            "package": job.package,
            "location": job.location,
            "experience": job.experience,
            "eligibility": job.eligibility,
            "last_date": job.last_date
        })

    return Response(data)


# ---------------- APPLY JOB ----------------
@api_view(['POST'])
def apply_job(request):

    student_id = request.data.get("student_id")
    job_id = request.data.get("job_id")

    try:
        student = Student.objects.get(id=student_id)
        job = Job.objects.get(id=job_id)

        # prevent duplicate application
        if JobApplication.objects.filter(student=student, job=job).exists():
            return Response({
                "message": "You have already applied for this job."
            }, status=400)

        JobApplication.objects.create(
            student=student,
            job=job
        )

        return Response({
            "message": "Applied Successfully"
        })

    except Student.DoesNotExist:
        return Response({"message": "Student not found"}, status=404)

    except Job.DoesNotExist:
        return Response({"message": "Job not found"}, status=404)


# ---------------- VIEW APPLICANTS ----------------
@api_view(['GET'])
def view_applicants(request, company_id):

    jobs = Job.objects.filter(company_id=company_id)
    applications = JobApplication.objects.filter(job__in=jobs)

    data = []

    for app in applications:
        data.append({
            "application_id": app.id,
            "student_name": app.student.name,
            "email": app.student.email,
            "mobile": app.student.mobile,
            "course": app.student.course,
            "job_role": app.job.job_role,
            "experience": app.job.experience,
            "package": app.job.package,
            "location": app.job.location,
            "resume": request.build_absolute_uri(app.student.resume.url)
                      if app.student.resume else None,
            "status": app.status,
            "applied_at": app.applied_at
        })

    return Response(data)


# ---------------- APPLIED COMPANIES ----------------
@api_view(['GET'])
def applied_companies(request, student_id):

    applications = JobApplication.objects.filter(student_id=student_id)

    data = []

    for app in applications:
        data.append({
            "application_id": app.id,   # ⭐ FIX ADDED
            "company": app.job.company.company_name,
            "job_role": app.job.job_role,
            "package": app.job.package,
            "location": app.job.location,
            "status": app.status
        })

    return Response(data)


# ---------------- UPDATE APPLICATION STATUS ----------------
@api_view(['POST'])
def update_application_status(request):

    application_id = request.data.get("application_id")
    status = request.data.get("status")

    if not application_id:
        return Response({"message": "application_id is required"}, status=400)

    try:
        application = JobApplication.objects.get(id=application_id)

        application.status = status
        application.save()

        return Response({
            "message": "Status updated successfully",
            "new_status": application.status
        })

    except JobApplication.DoesNotExist:
        return Response({
            "message": "Application not found (wrong application_id)"
        }, status=404)
    
    # ---------------- DELETE JOB ----------------
@api_view(['DELETE'])
def delete_job(request, job_id):

    try:
        job = Job.objects.get(id=job_id)
        job.delete()

        return Response({
            "message": "Job deleted successfully"
        })

    except Job.DoesNotExist:
        return Response({
            "message": "Job not found"
        }, status=404)
    
    # ---------------- UPDATE JOB ----------------
@api_view(['PUT'])
def update_job(request, job_id):

    try:
        job = Job.objects.get(id=job_id)

        data = request.data

        job.job_role = data.get("job_role")
        job.package = data.get("package")
        job.location = data.get("location")
        job.experience = data.get("experience")
        job.eligibility = data.get("eligibility")
        job.last_date = data.get("last_date")

        job.save()

        return Response({
            "message": "Job updated successfully"
        })

    except Job.DoesNotExist:
        return Response({
            "message": "Job not found"
        }, status=404)