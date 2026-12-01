document.addEventListener('DOMContentLoaded', function () {
  const canvas = document.getElementById('graficoProvincias');

  canvas.setAttribute(
    'aria-label',
    'Gráfico de barras comparando 136.214 defunciones con 68.064 nacimientos en Cuba en 2025'
  );

  const formatoMiles = function (valor) {
    return valor.toLocaleString('es-ES');
  };

  new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Defunciones', 'Nacimientos'],
      datasets: [
        {
          label: 'Personas (2025)',
          data: [136214, 68064],
          backgroundColor: ['#e63946', '#457b9d'],
          borderColor: ['#c12836', '#356280'],
          borderWidth: 1,
          borderRadius: 8,
          maxBarThickness: 90
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: true,
          text: 'Nacimientos vs. Defunciones en Cuba (2025)',
          color: '#1b263b',
          font: {
            family: 'Poppins, sans-serif',
            size: 16,
            weight: '600'
          },
          padding: {
            bottom: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(13, 27, 42, 0.95)',
          titleFont: {
            family: 'Inter, sans-serif',
            size: 13
          },
          bodyFont: {
            family: 'Inter, sans-serif',
            size: 13
          },
          padding: 12,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function (contexto) {
              return ' ' + formatoMiles(contexto.parsed.y) + ' personas';
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Cantidad de personas',
            color: '#495057',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#6c757d',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.06)'
          }
        },
        x: {
          title: {
            display: true,
            text: '2025',
            color: '#495057',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#343a40',
            font: {
              family: 'Inter, sans-serif',
              size: 13,
              weight: '600'
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
});
