import './styles.css';

const BRAND_NAME = 'Banco Titirilquén (CLON)';
const YEAR = new Date().getFullYear();

const app = document.querySelector<HTMLDivElement>('#root');

if (app) {
  app.innerHTML = `
  <!-- CLONE DISCLAIMER -->
  <div class="clone-banner" role="note" aria-label="Aviso de clon educativo">
    🚧 Sitio NO oficial — Proyecto educativo sin relación con ninguna entidad bancaria real.
  </div>

  <!-- Yellow Notification Banner -->
  <div class="notification-banner">
    <div class="notification-content">
      <svg class="notification-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
      <div class="notification-text">
        <strong>Cambio de horario sucursales</strong>
        <p>Desde el 3 de noviembre algunas sucursales funcionan en horario especial. Este es un sitio de práctica; la información es ficticia.</p>
      </div>
      <button class="notification-close" aria-label="Cerrar aviso">&times;</button>
    </div>
  </div>

  <!-- Header -->
  <header class="main-header">
    <div class="header-content">
      <div class="header-logos">
        <div class="logo-animado">
          <span class="logo-emoji">🐥</span>
          <span class="logo-text">${BRAND_NAME}</span>
        </div>
          
        <div class="logo-vina">
          <span class="vina-text">DEMO<sup>26</sup></span>
        </div>
      </div>
      <div class="header-actions">
        <button class="btn-ingresar">Ingresar</button>
        <button class="btn-menu" aria-label="Abrir menú">☰</button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hero-section">
    <div class="hero-overlay">
      <div class="hero-content">
        <h2 class="hero-subtitle"31 minutos</h2>
        <h1 class="hero-title">Banco de Banco Titirilquén de 31 minutos.</h1>
        <div class="hero-buttons">
          <button class="btn-primary">Conoce más</button>
          <button class="btn-secondary">Hazte cliente</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Savings Account Banner -->
  <div class="savings-banner">
    <button class="savings-close" aria-label="Cerrar banner">&times;</button>
    <div class="savings-content">
      <div class="savings-text">
        <h3>Conoce la<br><span class="highlight">Cuenta de Ahorro</span></h3>
        <p>Mantención<br><span class="highlight">Costo $0</span></p>
      </div>
      <button class="btn-savings">Abre tu cuenta</button>
    </div>
  </div>

  <!-- CTA Section -->
  <div class="cta-section">
    <p>¿Quieres ser cliente de ${BRAND_NAME}?</p>
    <button class="btn-cta">Abre tu cuenta</button>
  </div>

  <!-- Services Grid -->
  <section class="services-section">
    <div class="container">
      <h2 class="services-title">Cuéntanos,<br>¿qué<br>necesitas?</h2>
      <div class="services-grid">
        <div class="service-item"><div class="service-icon">🎁</div><p>Todos los productos</p></div>
        <div class="service-item"><div class="service-icon">💰</div><p>Beneficios y descuentos</p></div>
        <div class="service-item"><div class="service-icon">✈️</div><p>Tarjetas y Millas</p></div>
        <div class="service-item"><div class="service-icon">🏠</div><p>Comprar una propiedad</p></div>
        <div class="service-item"><div class="service-icon">🛡️</div><p>Estar asegurado</p></div>
        <div class="service-item"><div class="service-icon">🏪</div><p>Iniciar mi negocio</p></div>
        <div class="service-item"><div class="service-icon">💵</div><p>Necesito crédito</p></div>
        <div class="service-item"><div class="service-icon">📈</div><p>Ahorrar / Invertir</p></div>
      </div>
    </div>
  </section>

  <!-- Car Insurance Section -->
  <section class="insurance-section">
    <div class="container">
      <div class="insurance-card">
        <div class="insurance-image">
          <img src="/img/todos de 31 minutos al auto.jpg" alt="Seguro de Auto">
        </div>
        <div class="insurance-content">
          <h2>Contrata tu Seguro de Auto</h2>
          <p>Y obtén beneficios exclusivos de 31 minutos.</p>
          <button class="btn-red">Saber más</button>
        </div>
      </div>

      <div class="tabs-section">
        <div class="tabs">
          <button class="tab active">Seguro Automotriz</button>
          <button class="tab">Pagos al seño maguera</button>
          <button class="tab">Sorteo de un perro de mario hugo</button>
          <button class="tab">Crédito Consumo para tomerta china</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Credit Cards Section -->
  <section class="cards-section">
    <div class="container">
      <div class="cards-grid">
        <div class="card-item">
          <img src="/img/31minutos (16).jpg" alt="Pagos de tarjetas">
          <div class="card-content">
            <h3>Paga tus Tarjetas y Créditos</h3>
            <p>Aquí con tarjetas de otros bancos.</p>
          </div>
        </div>
        <div class="card-item">
          <img src="/img/31minutos (10).jpg" alt="Cuenta Life">
          <div class="card-content">
            <h3>Cuenta Corriente Life</h3>
            <p>¡La cuenta para toda tu life!</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Featured Section -->
  <section class="featured-section">
    <div class="container">
      <h2>DESTACADOS</h2>
      <div class="featured-grid">
        <div class="featured-item">
          <div class="featured-favorite">⭐</div>
          <img src="/img/31minutos (15).jpg" alt="Openday">
          <div class="featured-content">
            <h3>Inversiones</h3>
            <p>Inscríbete aquí.</p>
          </div>
        </div>
        <div class="featured-item">
          <div class="featured-favorite">⭐</div>
          <img src="/img/31minutos (3).jpg" alt="Beneficios">
          <div class="featured-content">
            <h3>Disfruta del programa de 31 minutos</h3>
            <p>Con tus tarjetas de ${BRAND_NAME}.</p>
          </div>
        </div>
        <div class="featured-item">
          <div class="featured-favorite">⭐</div>
          <img src="/img/31minutos (6).jpg" alt="Hipotecario">
          <div class="featured-content">
            <h3>Crédito para apostar</h3>
            <p>Tasas referenciales para demo.</p>
          </div>
        </div>
        <div class="featured-item">
          <img src="/img/31minutos (7).jpg" alt="Contribuciones">
          <div class="featured-content">
            <h3>Pago de contribuciones</h3>
            <p>Hazlo en cuotas sin interés.</p>
          </div>
        </div>
        <div class="featured-item">
          <img src="/img/31minutos (16).jpg" alt="Invita y gana">
          <div class="featured-content">
            <h3>Invita y gana con 31 minutos</h3>
            <p>Promoción ficticia para demo.</p>
          </div>
        </div>
        <div class="featured-item">
          <img src="/img/31minutos (11).jpg" alt="Inversiones">
          <div class="featured-content">
            <h3>Asesoría de Inversiones Online con el tio pelado</h3>
            <p>100% online y sin costo.</p>
          </div>
        </div>
        <div class="featured-item">
          <img src="/img/31minutos (12).jpg" alt="Pyme">
          <div class="featured-content">
            <h3>apollamos a tu canal de noticias</h3>
            <p>Fondos de apoyo para perror de mario hugo.</p>
          </div>
        </div>
        <div class="featured-item">
          <img src="/img/31minutos (2).jpg" alt="Martes descuento">
          <div class="featured-content">
            <h3>40% dcto. todos los martes (exclusivo para marionetas)</h3>
            <p>Pagando con tus tarjetas del banco.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Quick Access Section -->
  <section class="quick-access-section">
    <div class="container">
      <h2>ACCESOS RÁPIDOS</h2>
      <div class="quick-access-grid">
        <div class="quick-access-col">
          <div class="quick-access-icon">🎧</div>
          <ul>
            <li>Bolsita de Ahorro para Mini-Inversionistas.</li>
            <li>Club del Calcetín Desparejado.</li>
            <li>Cuenta Súper-Héroes Jubilados.</li>
            <li>Alcancía con Sonido de Animal al Depositar.</li>
            <li>Tienda de Títeres Emprendedores Autónomos.</li>
            <li>Seguro Anticaídas de Chanchitos de Ahorro.</li>
            <li>Millas por Abrazos Internacionales.</li>
          </ul>
        </div>
        <div class="quick-access-col">
          <div class="quick-access-icon">💳</div>
          <ul>
            <li>Monedas para Peques.</li>
            <li>Cuenta Senior con Tejido Gratis.</li>
            <li>Tienda Titirilquén.</li>
            <li>Descuentos Fantásticos.</li>
            <li>Hazla Cortita Cortita.</li>
            <li>Resultados del Gran Sorteo de Calcetines Perdidos.</li>

          </ul>
        </div>
        <div class="quick-access-col">
          <div class="quick-access-icon">👤</div>
          <ul>
            <li>Monedas para Peques.</li>
            <li>Cuenta Senior con Tejido Gratis.</li>
            <li>Tienda Titirilquén.</li>
            <li>Descuentos Fantásticos.</li>
            <li>Hazla Cortita Cortita.</li>
            <li>Resultados del Gran Sorteo de Calcetines Perdidos.</li>
            <li>${BRAND_NAME} verde.</li>
          </ul>
        </div>
        <div class="quick-access-col">
          <div class="quick-access-icon">🔥</div>
          <ul>
            <li>Alcancía Mágica Kids.</li>
            <li>Plan Abuelitos Felices.</li>
            <li>Tienda Miau Miau.</li>
            <li>Premios y Sonrisas.</li>
            <li>Hazla Suavecita.</li>
            <li>Concurso del Mejor Abrazo.</li>

          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Financial Indicators -->
  <section class="indicators-section">
    <div class="container">
      <div class="indicators-grid">
        <div class="indicator"><span class="indicator-label">IPSA</span><span class="indicator-value">9.322,90</span><span class="indicator-change negative">-1,99%</span></div>
        <div class="indicator"><span class="indicator-label">DÓLAR OBSERVADO</span><span class="indicator-value">940,53</span><span class="indicator-change negative">-0,33%</span></div>
        <div class="indicator"><span class="indicator-label">EURO</span><span class="indicator-value">1.084,68</span><span class="indicator-change negative">-0,61%</span></div>
        <div class="indicator"><span class="indicator-label">UF</span><span class="indicator-value">39.618,08</span><span class="indicator-change positive">+0,01%</span></div>
        <div class="indicator"><span class="indicator-label">UTM</span><span class="indicator-value">69.542,00</span><span class="indicator-change">0,00%</span></div>
        <div class="indicator"><span class="indicator-label">IPC</span><span class="indicator-value">108,50</span><span class="indicator-change positive">+0,40%</span></div>
        <div class="indicator"><span class="indicator-label">TPM</span><span class="indicator-value">4,75</span><span class="indicator-change">0,00%</span></div>
        <div class="indicator"><span class="indicator-label">FED FUND</span><span class="indicator-value">4,00</span><span class="indicator-change">0,00%</span></div>
      </div>
      <a href="#" class="indicators-link">Ver más indicadores</a>
    </div>
  </section>

  <!-- Footer -->
  <footer class="main-footer">
    <div class="container">
      <div class="footer-contact">
        <h3>Llámanos</h3>
        <p class="footer-phone">600 101 888</p>
        <div class="footer-social">
          <a href="#" aria-label="Twitter">𝕏</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="YouTube">▶</a>
          <a href="#" aria-label="Instagram">📷</a>
        </div>
      </div>

      <div class="footer-links">
        <div class="footer-col">
          <ul>
            <li>Alcancía Mágica Kids.</li>
            <li>Plan Abuelitos Felices.</li>
            <li>Tienda Miau Miau.</li>
            <li>Premios y Sonrisas.</li>
            <li>Hazla Suavecita.</li>
            <li>Concurso del Mejor Abrazo.</li>

          </ul>
        </div>
        <div class="footer-col">
          <ul>
            <li>Fondo Infantil “Pollito Reporter”.</li>
            <li>Cuenta Dorada Abuelas y Abuelos VIP.</li>
            <li>Tienda “Gallinita Emprededora”.</li>
            <li>Ofertas Rompe-Noticias.</li>
            <li>Hazla Flash.</li>
            <li>Reportes de Concursos Ridículamente Importantes.</li>

          </ul>
        </div>
      </div>

      <div class="footer-disclaimer">
        <p>Este es un proyecto educativo sin fines comerciales.</p>
        <p>© ${YEAR} ${BRAND_NAME}. Sitio de práctica — NO oficial.</p>
      </div>
    </div>
  </footer>
  `;

  // Add event listeners for interactive elements
  for (const btn of document.querySelectorAll('.notification-close, .savings-close')) {
    btn.addEventListener('click', (e) => {
      const parent = (e.target as HTMLElement).closest('.notification-banner, .savings-banner');
      if (parent) parent.classList.add('hidden');
    });
  }

  for (const tab of document.querySelectorAll('.tab')) {
    tab.addEventListener('click', (e) => {
      for (const t of document.querySelectorAll('.tab')) t.classList.remove('active');
      (e.target as HTMLElement).classList.add('active');
    });
  }
}
