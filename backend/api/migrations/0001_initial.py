from django.db import migrations, models


def create_initial_data(apps, schema_editor):
    Admin = apps.get_model('api', 'Admin')
    Employee = apps.get_model('api', 'Employee')
    EditHistory = apps.get_model('api', 'EditHistory')

    admin1 = Admin.objects.create(name='Alice Gray', email='alice@company.com', password='alice123')
    admin2 = Admin.objects.create(name='Ben Ramirez', email='ben@company.com', password='ben123')
    admin3 = Admin.objects.create(name='Clara Nguyen', email='clara@company.com', password='clara123')

    employee = Employee.objects.create(
        name='Daniel Lee',
        email='daniel@company.com',
        password='daniel@company.com',
        image_data='',
    )

    EditHistory.objects.create(employee=employee, admin=admin1)


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name='Admin',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=180)),
                ('email', models.EmailField(max_length=254, unique=True)),
                ('password', models.CharField(max_length=128)),
                ('image_data', models.TextField(blank=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name='Employee',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=180)),
                ('email', models.EmailField(max_length=254, unique=True)),
                ('password', models.CharField(max_length=128)),
                ('image_data', models.TextField(blank=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name='EditHistory',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('edited_at', models.DateTimeField(auto_now_add=True)),
                ('admin', models.ForeignKey(null=True, on_delete=models.SET_NULL, to='api.admin')),
                ('employee', models.ForeignKey(on_delete=models.CASCADE, related_name='edit_history', to='api.employee')),
            ],
        ),
        migrations.RunPython(create_initial_data),
    ]
