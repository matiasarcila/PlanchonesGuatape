function enviar(e) {
    e.preventDefault();
    var nombre = document.getElementById('nombre').value;
    var fecha  = document.getElementById('fecha').value;
    var plan   = document.getElementById('plan').options[document.getElementById('plan').selectedIndex].text;
    alert('Reserva confirmada, ' + nombre + '!\nFecha: ' + fecha + '\n' + plan);
    e.target.reset();
}

document.getElementById('fecha').min = new Date().toISOString().split('T')[0];
