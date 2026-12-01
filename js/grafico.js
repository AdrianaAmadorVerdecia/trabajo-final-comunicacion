document.addEventListener('DOMContentLoaded', function () {
  const canvas = document.getElementById('graficoProvincias');

  canvas.setAttribute(
    'aria-label',
    'Gráfico de barras comparando 136.214 defunciones con 68.064 nacimientos en Cuba en 2025'
  );

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Defunciones', 'Nacimientos'],
      datasets: [
        {
          label: 'Personas (2025)',
          data: [136214, 68064],
          backgroundColor: ['#b33a3a', '#0d6efd'],
          borderColor: ['#8a2a2a', '#0b5ed7'],
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: true,
          text: 'Nacimientos vs. Defunciones en Cuba (2025)'
        }
      },
      scales: {
        y: {
          title: {
            display: true,
            text: 'Cantidad de personas'
          }
        }
      }
    }
  });
});
