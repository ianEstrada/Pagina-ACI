from django.shortcuts import render

def index(request):
    return render(request, 'core/index.html')

def servicios(request):
    return render(request, 'core/servicios.html')

def certificaciones(request):
    return render(request, 'core/certificaciones.html')

def ciberseguridad(request):
    return render(request, 'core/ciberseguridad.html')

def infraestructura(request):
    return render(request, 'core/infraestructura.html')

def datacenter(request):
    return render(request, 'core/datacenter.html')

def desarrollo(request):
    return render(request, 'core/desarrollo.html')

def contact(request):
    return render(request, 'core/contact.html')

def about(request):
    return render(request, 'core/about.html')

def terminos(request):
    return render(request, 'core/terminos.html')

def cookies(request):
    return render(request, 'core/cookies.html')

def aviso_legal(request):
    return render(request, 'core/aviso_legal.html')
