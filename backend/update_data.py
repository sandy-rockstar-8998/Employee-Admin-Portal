import os
import sys

# Ensure project root is on path
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
import django
django.setup()

from api.models import Admin, Employee, EditHistory

admins = [
    {"name": "Santhosh", "email": "santhosh@gmail.com", "password": "santhosh123"},
    {"name": "Thilaga", "email": "thilaga@gmail.com", "password": "thilaga123"},
    {"name": "jana", "email": "jana@gmail.com", "password": "jana123"},
]

employees = [
    {"name": "Sandhiya", "email": "sandhiya@gmail.com", "password": "sandhiya123"},
    {"name": "Ramesh", "email": "ramesh@gmail.com", "password": "ramesh123"},
]

# Upsert admins
admin_emails = [a['email'] for a in admins]
for a in admins:
    obj, created = Admin.objects.update_or_create(
        email=a['email'],
        defaults={
            'name': a['name'],
            'password': a['password'],
            'image_data': ''
        }
    )
    # created/updated Admin: operation performed

# Remove any admins not in the provided list
removed_admins = Admin.objects.exclude(email__in=admin_emails)
if removed_admins.exists():
    removed_admins.delete()

# Upsert employees
employee_emails = [e['email'] for e in employees]
for e in employees:
    obj, created = Employee.objects.update_or_create(
        email=e['email'],
        defaults={
            'name': e['name'],
            'password': e['password'],
            'image_data': ''
        }
    )
    # created/updated Employee: operation performed

# Remove any employees not in the provided list
removed_emps = Employee.objects.exclude(email__in=employee_emails)
if removed_emps.exists():
    removed_emps.delete()

# Ensure each employee has at least one EditHistory entry pointing to the first admin
first_admin = Admin.objects.filter(email=admin_emails[0]).first()
if first_admin:
    for emp in Employee.objects.all():
        if not emp.edit_history.exists():
            eh = EditHistory.objects.create(employee=emp, admin=first_admin)
            # Created EditHistory for employee

# Update complete.
