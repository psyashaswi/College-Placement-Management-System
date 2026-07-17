from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Student


# ---------------- REGISTER ----------------
@api_view(['POST'])
def register_student(request):
    data = request.data

    try:
        Student.objects.create(
            username=data.get("username"),
            password=data.get("password"),
            name=data.get("name"),
            email=data.get("email"),
            mobile=data.get("mobile"),
            course=data.get("course")
        )

        return Response({
            "message": "Registration Successful"
        })

    except Exception as e:
        return Response({
            "message": str(e)
        }, status=400)


# ---------------- LOGIN ----------------
@api_view(['POST'])
def login_student(request):
    username = request.data.get("username")
    password = request.data.get("password")

    try:
        student = Student.objects.get(
            username=username,
            password=password
        )

        return Response({
            "message": "Login Successful",
            "student": {
                "id": student.id,
                "username": student.username,
                "name": student.name,
                "email": student.email,
                "mobile": student.mobile,
                "course": student.course,
                "resume": student.resume.url if student.resume else None
            }
        })

    except Student.DoesNotExist:
        return Response(
            {"message": "Invalid Username or Password"},
            status=400
        )


# ---------------- UPLOAD RESUME ----------------
@api_view(['POST'])
def upload_resume(request):

    student_id = request.data.get("student_id")
    resume = request.FILES.get("resume")

    if not resume:
        return Response(
            {"message": "No file selected"},
            status=400
        )

    try:
        student = Student.objects.get(id=student_id)

        student.resume = resume
        student.save()

        return Response({
            "message": "Resume Uploaded Successfully",
            "resume": student.resume.url
        })

    except Student.DoesNotExist:
        return Response(
            {"message": "Student Not Found"},
            status=404
        )
    
# ---------------- EDIT PROFILE ----------------
@api_view(['PUT'])
def edit_profile(request):

    student_id = request.data.get("student_id")

    try:
        student = Student.objects.get(id=student_id)

        student.name = request.data.get("name")
        student.email = request.data.get("email")
        student.mobile = request.data.get("mobile")
        student.course = request.data.get("course")

        student.save()

        return Response({
            "message": "Profile Updated Successfully",
            "student": {
                "id": student.id,
                "username": student.username,
                "name": student.name,
                "email": student.email,
                "mobile": student.mobile,
                "course": student.course
            }
        })

    except Student.DoesNotExist:
        return Response(
            {"message": "Student Not Found"},
            status=404
        )


# ---------------- UPLOAD PROFILE PHOTO ----------------
@api_view(['POST'])
def upload_profile_photo(request):

    student_id = request.data.get("student_id")
    photo = request.FILES.get("profile_photo")

    if not photo:
        return Response(
            {"message": "No photo selected"},
            status=400
        )

    try:
        student = Student.objects.get(id=student_id)

        student.profile_photo = photo
        student.save()

        return Response({
            "message": "Profile Photo Uploaded Successfully",
            "photo": student.profile_photo.url
        })

    except Student.DoesNotExist:
        return Response(
            {"message": "Student Not Found"},
            status=404
        )

