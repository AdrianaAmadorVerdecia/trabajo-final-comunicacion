document.addEventListener('DOMContentLoaded', function () {
  const formatoMiles = function (valor) {
    return valor.toLocaleString('es-ES');
  };

  /* ---------- Contadores animados del hero ---------- */
  const contadores = document.querySelectorAll('.counter-number');

  const animarContador = function (elemento) {
    const objetivo = parseInt(elemento.dataset.target, 10);
    const duracion = 2000;
    const inicio = performance.now();

    const actualizar = function (ahora) {
      const progreso = Math.min((ahora - inicio) / duracion, 1);
      const suavizado = 1 - Math.pow(1 - progreso, 3);
      const valorActual = Math.floor(objetivo * suavizado);

      elemento.textContent = formatoMiles(valorActual);

      if (progreso < 1) {
        requestAnimationFrame(actualizar);
      } else {
        elemento.textContent = formatoMiles(objetivo);
      }
    };

    requestAnimationFrame(actualizar);
  };

  contadores.forEach(animarContador);

  /* ---------- Gráfico de líneas de tendencia ---------- */
  const canvas = document.getElementById('graficoTendencia');

  if (!canvas) {
    return;
  }

  canvas.setAttribute(
    'aria-label',
    'Gráfico de líneas con la evolución de nacimientos y defunciones en Cuba entre 2021 y 2025'
  );

  new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: ['2021', '2022', '2023', '2024', '2025'],
      datasets: [
        {
          label: 'Nacimientos',
          data: [99096, 95403, 90392, 71358, 68064],
          borderColor: '#457b9d',
          backgroundColor: 'rgba(69, 123, 157, 0.12)',
          pointBackgroundColor: '#457b9d',
          pointBorderColor: '#ffffff',
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 3,
          tension: 0.35,
          fill: true
        },
        {
          label: 'Defunciones',
          data: [167675, 120108, 117739, 128098, 136214],
          borderColor: '#e63946',
          backgroundColor: 'rgba(230, 57, 70, 0.12)',
          pointBackgroundColor: '#e63946',
          pointBorderColor: '#ffffff',
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 3,
          tension: 0.35,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 1300,
        easing: 'easeOutQuart'
      },
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          labels: {
            color: '#241a4d',
            font: {
              family: 'Inter, sans-serif',
              size: 13,
              weight: '600'
            },
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        title: {
          display: true,
          text: 'Nacimientos y defunciones en Cuba (2021-2025)',
          color: '#241a4d',
          font: {
            family: 'Montserrat, sans-serif',
            size: 16,
            weight: '700'
          },
          padding: {
            bottom: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(36, 26, 77, 0.95)',
          titleColor: '#ffffff',
          bodyColor: '#e9e2ff',
          borderColor: '#7c3aed',
          borderWidth: 1,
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
          callbacks: {
            label: function (contexto) {
              return ' ' + contexto.dataset.label + ': ' + formatoMiles(contexto.parsed.y) + ' personas';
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
            color: '#4b5563',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#6b7280',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(36, 26, 77, 0.07)'
          }
        },
        x: {
          ticks: {
            color: '#241a4d',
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
