var planes  = ['Plan Básico — $150.000 COP', 'Plan Fiesta — $300.000 COP', 'Plan Premium — $500.000 COP'];
var horas   = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM'];
var muelles = ['Muelle Principal', 'Muelle Norte', 'Muelle Sur'];
var estados = [
    { texto: 'Confirmada', clase: 'estado-confirmada' },
    { texto: 'Pendiente',  clase: 'estado-pendiente'  },
    { texto: 'Cancelada',  clase: 'estado-cancelada'  }
];

function rand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function fechaFutura() {
    var d = new Date();
    d.setDate(d.getDate() + Math.floor(Math.random() * 45) + 1);
    return d.toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
}

function buscarReserva(e) {
    e.preventDefault();

    var nombre    = document.getElementById('nombre-check').value.trim();
    var documento = document.getElementById('doc-check').value.trim();
    var estado    = rand(estados);

    document.getElementById('res-nombre').textContent    = nombre;
    document.getElementById('res-documento').textContent = documento;
    document.getElementById('res-plan').textContent      = rand(planes);
    document.getElementById('res-fecha').textContent     = fechaFutura();
    document.getElementById('res-hora').textContent      = rand(horas);
    document.getElementById('res-muelle').textContent    = rand(muelles);
    document.getElementById('res-personas').textContent  = Math.floor(Math.random() * 19 + 2) + ' personas';

    var badge = document.getElementById('res-estado');
    badge.textContent = estado.texto;
    badge.className   = 'estado-badge ' + estado.clase;

    document.getElementById('resultado').style.display = 'block';
}
