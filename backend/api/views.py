import json
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Admin, Employee, EditHistory


def json_response(data, status=200):
    return JsonResponse(data, status=status, safe=False)


@csrf_exempt
def login_view(request):
    if request.method != 'POST':
        return json_response({'detail': 'Use POST for login.'}, status=405)

    try:
        payload = json.loads(request.body.decode('utf-8'))
    except json.JSONDecodeError:
        return json_response({'detail': 'Invalid JSON payload.'}, status=400)

    email = payload.get('email', '').strip().lower()
    password = payload.get('password', '')

    if not email or not password:
        return json_response({'detail': 'Email and password are required.'}, status=400)

    admin = Admin.objects.filter(email__iexact=email, password=password).first()
    if admin:
        return json_response({'role': 'admin', 'id': admin.id, 'name': admin.name})

    employee = Employee.objects.filter(email__iexact=email, password=password).first()
    if employee:
        return json_response({'role': 'employee', 'id': employee.id, 'name': employee.name})

    return json_response({'detail': 'Invalid credentials.'}, status=401)


@csrf_exempt
def employees_list(request):
    if request.method == 'GET':
        employees = []
        for employee in Employee.objects.all().order_by('-id'):
            employees.append({
                'id': employee.id,
                'name': employee.name,
                'email': employee.email,
                'image_data': employee.image_data,
            })
        return json_response({'employees': employees})

    if request.method == 'POST':
        try:
            payload = json.loads(request.body.decode('utf-8'))
        except json.JSONDecodeError:
            return json_response({'detail': 'Invalid JSON payload.'}, status=400)

        name = payload.get('name', '').strip()
        email = payload.get('email', '').strip().lower()
        password = payload.get('password') or email
        image_data = payload.get('image_data', '')
        admin_id = payload.get('admin_id')

        if not name or not email or not admin_id:
            return json_response({'detail': 'Name, email, and admin_id are required.'}, status=400)

        admin = Admin.objects.filter(id=admin_id).first()
        if not admin:
            return json_response({'detail': 'Admin not found.'}, status=404)

        employee = Employee.objects.create(
            name=name,
            email=email,
            password=password,
            image_data=image_data,
        )
        EditHistory.objects.create(employee=employee, admin=admin)

        return json_response({'detail': 'Employee created.', 'id': employee.id}, status=201)

    return json_response({'detail': 'Method not allowed.'}, status=405)


@csrf_exempt
def employee_detail(request, employee_id):
    employee = Employee.objects.filter(id=employee_id).first()
    if not employee:
        return json_response({'detail': 'Employee not found.'}, status=404)

    if request.method == 'GET':
        edit_history = []
        for history in employee.edit_history.order_by('-edited_at').all():
            edit_history.append({
                'id': history.id,
                'admin_id': history.admin.id if history.admin else None,
                'admin_name': history.admin.name if history.admin else 'Unknown',
                'admin_email': history.admin.email if history.admin else 'Unknown',
                'edited_at': history.edited_at.isoformat(),
            })

        return json_response({
            'id': employee.id,
            'name': employee.name,
            'email': employee.email,
            'image_data': employee.image_data,
            'created_at': employee.created_at.isoformat(),
            'edit_history': edit_history,
        })

    if request.method in ['PUT', 'PATCH']:
        try:
            payload = json.loads(request.body.decode('utf-8'))
        except json.JSONDecodeError:
            return json_response({'detail': 'Invalid JSON payload.'}, status=400)

        name = payload.get('name', '').strip()
        email = payload.get('email', '').strip().lower()
        image_data = payload.get('image_data', '')
        admin_id = payload.get('admin_id')

        if not name or not email or not admin_id:
            return json_response({'detail': 'Name, email and admin_id are required.'}, status=400)

        admin = Admin.objects.filter(id=admin_id).first()
        if not admin:
            return json_response({'detail': 'Admin not found.'}, status=404)

        employee.name = name
        employee.email = email
        employee.image_data = image_data
        employee.save()
        EditHistory.objects.create(employee=employee, admin=admin)

        return json_response({'detail': 'Employee updated.'})

    if request.method == 'DELETE':
        employee.delete()
        return json_response({'detail': 'Employee deleted.'})

    return json_response({'detail': 'Method not allowed.'}, status=405)
