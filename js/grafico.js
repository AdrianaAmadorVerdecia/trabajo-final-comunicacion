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

  /* ---------- Gráfico de barras comparativo ---------- */
  const canvas = document.getElementById('graficoComparativo');

  if (!canvas) {
    return;
  }

  canvas.setAttribute(
    'aria-label',
    'Gráfico de barras comparando 136.214 defunciones con 68.064 nacimientos en Cuba en 2025'
  );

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
          borderRadius: 10,
          maxBarThickness: 120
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
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: true,
          text: 'Defunciones vs. Nacimientos en Cuba (2025)',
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
              size: 14,
              weight: '700'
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
