from django.db import models
from placement.models import Student


# ---------------- COMPANY MODEL ----------------
class Company(models.Model):
    company_name = models.CharField(max_length=200)
    hr_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)
    location = models.CharField(max_length=100)

    def __str__(self):
        return self.company_name


# ---------------- JOB MODEL ----------------
class Job(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE)

    job_role = models.CharField(max_length=100)
    package = models.CharField(max_length=50)
    location = models.CharField(max_length=100)
    experience = models.CharField(
        max_length=50,
        default="Fresher"
    )
    eligibility = models.CharField(max_length=100)
    last_date = models.DateField()

    def __str__(self):
        return f"{self.company.company_name} - {self.job_role}"


# ---------------- JOB APPLICATION MODEL ----------------
class JobApplication(models.Model):
    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE
    )

    applied_at = models.DateTimeField(auto_now_add=True)

    status = models.CharField(
        max_length=50,
        default="Applied"
    )

    def __str__(self):
        return f"{self.student.name} -> {self.job.job_role}"

