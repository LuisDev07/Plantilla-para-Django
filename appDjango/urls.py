from django.urls import path
from django.shortcuts import redirect
from . import views

urlpatterns = [
 path('', views.index, name='index'),
 path('home', views.home, name='home'),
   

]

