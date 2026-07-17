from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Admin
from placement.models import Student
from company.models import Company
from company.models import Job



# ---------------- ADMIN LOGIN ----------------
@api_view(['POST'])
def admin_login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    try:

        admin = Admin.objects.get(
            username=username,
            password=password
        )

        return Response({
            "message": "Admin Login Successful",
            "admin": {
                "id": admin.id,
                "username": admin.username
            }
        })

    except Admin.DoesNotExist:

        return Response({
            "message": "Invalid Username or Password"
        }, status=400)
    
    # ---------------- VIEW ALL JOBS ----------------
@api_view(['GET'])
def view_jobs(request):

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
            "last_date": job.last_date,
        })

    return Response(data)


# ---------------- ADMIN DASHBOARD STATS ----------------
@api_view(['GET'])
def dashboard_stats(request):

    return Response({
        "total_students": Student.objects.count(),
        "total_companies": Company.objects.count(),
        "total_jobs": Job.objects.count(),
        
    })
    


# ---------------- VIEW ALL STUDENTS ----------------
@api_view(['GET'])
def view_students(request):

    students = Student.objects.all()

    data = []

    for student in students:

        data.append({
            "id": student.id,
            "name": student.name,
            "email": student.email,
            "mobile": student.mobile,
            "course": student.course,
            
        })

    return Response(data)

# ---------------- VIEW ALL COMPANIES ----------------
@api_view(['GET'])
def view_companies(request):

    companies = Company.objects.all()

    data = []

    for company in companies:

        data.append({
            "id": company.id,
            "company_name": company.company_name,
            "hr_name": company.hr_name,
            "email": company.email,
            "phone": company.phone,
        })

    return Response(data)


# ---------------- VIEW ALL JOBS ----------------
@api_view(['GET'])
def view_jobs(request):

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
            "last_date": job.last_date,
        })

    return Response(data)

