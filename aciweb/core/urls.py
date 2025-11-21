from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('servicios/', views.servicios, name='servicios'),
    path('certificaciones/', views.certificaciones, name='certificaciones'),

    path('ciberseguridad/', views.ciberseguridad, name='ciberseguridad'),
    path('infraestructura/', views.infraestructura, name='infraestructura'),
    path('datacenter/', views.datacenter, name='datacenter'),
    path('desarrollo/', views.desarrollo, name='desarrollo'),

    path('contact/', views.contact, name='contact'),
    path('about/', views.about, name='about'),
    path('terminos/', views.terminos, name='terminos'),
    path('cookies/', views.cookies, name='cookies'),
    path('aviso-legal/', views.aviso_legal, name='aviso-legal'),
]
