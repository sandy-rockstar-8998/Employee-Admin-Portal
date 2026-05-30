from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_view),
    path('employees/', views.employees_list),
    path('employees/<int:employee_id>/', views.employee_detail),
]
