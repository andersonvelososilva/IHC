from django.shortcuts import render
from .models import Horario, Linha

def index(request):
    return render(request, 'noponto/index.html')

def search(request):
    origin = request.GET.get('origin', '')
    destination = request.GET.get('destination', '')
    date = request.GET.get('date', '')
    
    # Simple filtering for demonstration
    results = Horario.objects.filter(
        linha__origem__icontains=origin,
        linha__destino__icontains=destination
    )
    
    context = {
        'results': results,
        'origin': origin,
        'destination': destination,
        'date': date
    }
    return render(request, 'noponto/search_results.html', context)

def login_view(request):
    return render(request, 'noponto/login.html')

def signup_view(request):
    return render(request, 'noponto/signup.html')

def routes(request):
    return render(request, 'noponto/routes.html')

def offers(request):
    return render(request, 'noponto/offers.html')

def manage_booking(request):
    return render(request, 'noponto/manage_booking.html')
