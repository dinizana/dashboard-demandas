/**
 * Lógica do Dashboard Demandas PLC
 * Gere as animações e interações.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const barFills = document.querySelectorAll('.bar-fill');
    const dashboardSection = document.querySelector('#dashboard');

    /**
     * Função para "acender" as barras do gráfico
     */
    const animateBars = () => {
        barFills.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width) {
                bar.style.width = width;
                bar.style.opacity = "1";
            }
        });
    };

    /**
     * Detetar quando o painel fica visível no ecrã
     */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateBars();
            } else {
                // Opcional: Reseta para re-animar ao subir/descer
                barFills.forEach(bar => {
                    bar.style.width = "0";
                    bar.style.opacity = "0";
                });
            }
        });
    }, { threshold: 0.15 });

    if (dashboardSection) observer.observe(dashboardSection);

    /**
     * Scroll Suave
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});