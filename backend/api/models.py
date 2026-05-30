from django.db import models


class Admin(models.Model):
    name = models.CharField(max_length=180)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    image_data = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Employee(models.Model):
    name = models.CharField(max_length=180)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    image_data = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class EditHistory(models.Model):
    employee = models.ForeignKey(Employee, related_name='edit_history', on_delete=models.CASCADE)
    admin = models.ForeignKey(Admin, on_delete=models.SET_NULL, null=True)
    edited_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.admin} edited {self.employee} at {self.edited_at}'
