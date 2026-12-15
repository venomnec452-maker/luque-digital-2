import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowUpRight,
  Search,
  CarFront,
  ShieldCheck,
  Building2,
  Newspaper,
  MapPin,
  Phone,
  Mail,
  Clock3,
  ChevronRight,
  ExternalLink,
  ChevronUp,
  FileText,
  BadgeAlert,
  FileCheck2,
  CalendarDays,
  UserCheck,
  BookOpen,
  Network,
  TrafficCone,
  X,
  Download,
  Eye
} from 'lucide-react';

import Header from './components/Header.jsx';
import HeroSlider from './components/HeroSlider.jsx';
import SearchModal from './components/SearchModal.jsx';
import SectionTitle from './components/SectionTitle.jsx';
import ServiceModal from './components/ServiceModal.jsx';
import { services, news, quickLinks, categories, municipalStats, mayorInfo } from './data/content.js';

// Páginas internas dedicadas
import HistoriaPage from './pages/HistoriaPage.jsx';
import LugaresHistoricosPage from './pages/LugaresHistoricosPage.jsx';
import BarriosPage from './pages/BarriosPage.jsx';
import RecreacionPage from './pages/RecreacionPage.jsx';
import EventosPage from './pages/EventosPage.jsx';
import MercadosFeriasPage from './pages/MercadosFeriasPage.jsx';
import GobiernoPage from './pages/GobiernoPage.jsx';
import TransparenciaPage from './pages/TransparenciaPage.jsx';
import GestionesPage from './pages/GestionesPage.jsx';

export default function App() {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || '#inicio');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedService, setSelectedService] = useState(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const searchInputRef = useRef(null);

  // Escuchar cambios en la URL (Hash Routing interno)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#inicio';
      setCurrentHash(hash);

      const subpages = [
        '#historia',
        '#lugares-historicos',
        '#lugares-y-edificios-historicos',
        '#barrios',
        '#recreacion',
        '#recreacion-y-espacios-publicos',
        '#eventos',
        '#mercados-ferias',
        '#mercados-y-ferias',
        '#intendente',
        '#intendente-municipal',
        '#junta-municipal',
        '#concejales',
        '#concejales-municipales',
        '#directores',
        '#directores-municipales',
        '#gabinete',
        '#denuncias-consultas',
        '#denuncias',
        '#formulario-transparencia',
        '#ordenanzas-municipales',
        '#ordenanzas',
        '#normativas-legales-vigentes',
        '#normativas',
        '#resoluciones-municipales',
        '#resoluciones',
        '#fonacide',
        '#fonacide/plan-obras-priorizadas',
        '#consejo-del-fonacide',
        '#presupuesto-general',
        '#presupuesto',
        '#patip',
        '#matriz-patip',
        '#plan-anual-patip',
        '#ley-5189',
        '#ley-5189/nomina-salarial-vigente',
        '#salarios-de-funcionarios',
        '#estructura-remuneraciones',
        '#ley-5282',
        '#informacion-publica',
        '#ley-7089',
        '#conflicto-de-intereses',
        '#gestiones-municipales'
      ];

      if (subpages.includes(hash) || hash.startsWith('#gestiones-municipales/') || hash === '#inicio' || !hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#licencia-conducir' || hash === '#registro-conducir') {
        const found = services.find((s) => s.id === 'licencia-conducir');
        if (found) setSelectedService(found);
        setTimeout(() => {
          const el = document.getElementById('gestiones');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (hash === '#habilitacion-vehicular' || hash === '#habilitacion-rodados') {
        const found = services.find((s) => s.id === 'habilitacion-vehicular');
        if (found) setSelectedService(found);
        setTimeout(() => {
          const el = document.getElementById('gestiones');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (hash === '#gestiones') {
        setTimeout(() => {
          const el = document.getElementById('gestiones');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        // Desplazamiento a sección del home
        try {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } catch {
          // ignore invalid query selector
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Escuchar atajo Ctrl+K para abrir el buscador modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT')) {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Botón flotante para volver arriba
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredServices = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory =
        activeCategory === 'Todos' || s.tag.toLowerCase() === activeCategory.toLowerCase();
      if (!matchesCategory) return false;
      if (!cleanQuery) return true;
      const haystack = (s.title + ' ' + s.description + ' ' + s.tag).toLowerCase();
      return haystack.includes(cleanQuery);
    });
  }, [query, activeCategory]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHome = useCallback(() => {
    window.location.hash = '#inicio';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Renderizado dinámico de la vista según la URL/Hash
  const renderViewContent = () => {
    if (currentHash === '#gestiones-municipales' || currentHash.startsWith('#gestiones-municipales/')) {
      const slug = currentHash.startsWith('#gestiones-municipales/')
        ? currentHash.slice('#gestiones-municipales/'.length)
        : '';
      return <GestionesPage selectedItemSlug={slug} onBackToHome={navigateToHome} />;
    }

    switch (currentHash) {
      // Menú CIUDAD
      case '#historia':
        return <HistoriaPage onBackToHome={navigateToHome} />;
      case '#lugares-historicos':
      case '#lugares-y-edificios-historicos':
        return <LugaresHistoricosPage onBackToHome={navigateToHome} />;
      case '#barrios':
        return <BarriosPage onBackToHome={navigateToHome} />;
      case '#recreacion':
      case '#recreacion-y-espacios-publicos':
        return <RecreacionPage onBackToHome={navigateToHome} />;
      case '#eventos':
        return <EventosPage onBackToHome={navigateToHome} />;
      case '#mercados-ferias':
      case '#mercados-y-ferias':
        return <MercadosFeriasPage onBackToHome={navigateToHome} />;

      // Menú GOBIERNO
      case '#intendente':
      case '#intendente-municipal':
      case '#biografia-intendente':
        return <GobiernoPage key={currentHash} defaultTab="intendente" onBackToHome={navigateToHome} />;
      case '#junta-municipal':
      case '#junta':
      case '#concejales':
      case '#concejales-municipales':
        return <GobiernoPage key={currentHash} defaultTab="junta" onBackToHome={navigateToHome} />;
      case '#directores':
      case '#directores-municipales':
      case '#gabinete':
        return <GobiernoPage key={currentHash} defaultTab="directores" onBackToHome={navigateToHome} />;

      // Menú TRANSPARENCIA
      case '#denuncias-consultas':
      case '#denuncias':
      case '#formulario-transparencia':
        return <TransparenciaPage key={currentHash} defaultTab="denuncias" onBackToHome={navigateToHome} />;
      case '#ordenanzas-municipales':
      case '#ordenanzas':
      case '#normativas-legales-vigentes':
      case '#normativas':
        return <TransparenciaPage key={currentHash} defaultTab="ordenanzas" onBackToHome={navigateToHome} />;
      case '#resoluciones-municipales':
      case '#resoluciones':
        return <TransparenciaPage key={currentHash} defaultTab="resoluciones" onBackToHome={navigateToHome} />;
      case '#fonacide':
      case '#consejo-del-fonacide':
        return <TransparenciaPage key={currentHash} defaultTab="fonacide" onBackToHome={navigateToHome} />;
      case '#fonacide/plan-obras-priorizadas':
        return <TransparenciaPage key={currentHash} defaultTab="fonacide" defaultFonacideView={true} onBackToHome={navigateToHome} />;
      case '#presupuesto-general':
      case '#presupuesto':
        return <TransparenciaPage key={currentHash} defaultTab="presupuesto" onBackToHome={navigateToHome} />;
      case '#patip':
      case '#matriz-patip':
      case '#plan-anual-patip':
        return <TransparenciaPage key={currentHash} defaultTab="patip" onBackToHome={navigateToHome} />;
      case '#patip/control-interno-mecip':
        return <TransparenciaPage key={currentHash} defaultTab="patip" defaultMecipView={true} onBackToHome={navigateToHome} />;
      case '#ley-5189':
      case '#salarios-de-funcionarios':
      case '#estructura-remuneraciones':
        return <TransparenciaPage key={currentHash} defaultTab="ley5189" onBackToHome={navigateToHome} />;
      case '#ley-5189/nomina-salarial-vigente':
        return <TransparenciaPage key={currentHash} defaultTab="ley5189" defaultNominaView={true} onBackToHome={navigateToHome} />;
      case '#ley-5282':
      case '#informacion-publica':
        return <TransparenciaPage key={currentHash} defaultTab="ley5282" onBackToHome={navigateToHome} />;
      case '#ley-7089':
      case '#conflicto-de-intereses':
        return <TransparenciaPage key={currentHash} defaultTab="ley7089" onBackToHome={navigateToHome} />;

      // VISTA PRINCIPAL (HOME)
      default:
        return (
          <>
            {/* HERO SLIDER ANIMADO MODERNO */}
            <HeroSlider />

            {/* SECCIÓN 1: DOCUMENTOS Y NORMATIVAS DESTACADAS */}
            <section className="featured-docs-section" aria-label="Documentos y normativas de interés">
              <div className="container">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">PORTAL MUNICIPAL DE LUQUE</span>
                  <h2>Documentos y Disposiciones Oficiales</h2>
                  <p>Acceso directo a las normativas, organigramas y reglamentos de la administración pública municipal.</p>
                </div>

                <div className="grid-cards">
                  <div className="card">
                    <div className="card-top-icon">
                      <BookOpen size={24} />
                    </div>
                    <h3>📋 Manual de Funciones</h3>
                    <p>
                      Descripciones de las actividades que desarrollan cada puesto en todas las unidades
                      misionales y de asesoramiento de la Municipalidad de Luque.
                    </p>
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => setManualModalOpen(true)}
                      style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
                    >
                      <span>VER MANUAL</span>
                      <span className="arrow-sym">→</span>
                    </button>
                  </div>

                  <div className="card">
                    <div className="card-top-icon">
                      <Network size={24} />
                    </div>
                    <h3>🏢 Organigrama Municipal</h3>
                    <p>
                      Representación gráfica de la estructura municipal y esquema sobre las relaciones
                      jerárquicas, secretarías y direcciones en vigor.
                    </p>
                    <a className="btn-link" href="#directores">
                      <span>VER ORGANIGRAMA</span>
                      <span className="arrow-sym">→</span>
                    </a>
                  </div>

                  <div className="card">
                    <div className="card-top-icon">
                      <TrafficCone size={24} />
                    </div>
                    <h3>🚦 Ordenanza de Tránsito 05/2024</h3>
                    <p>
                      Actualización del Reglamento General de Tránsito con el fin de mejorar la seguridad,
                      el estacionamiento y el bienestar común en Luque.
                    </p>
                    <a className="btn-link" href="#ordenanzas-municipales">
                      <span>VER ORDENANZA</span>
                      <span className="arrow-sym">→</span>
                    </a>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 2: GESTIONES Y TRÁMITES PARA LA CIUDADANÍA */}
            <section className="services-section section-pad" id="gestiones">
              <div className="container">
                <SectionTitle
                  eyebrow="ATENCIÓN AL CONTRIBUYENTE"
                  title="Gestiones y Trámites Municipales"
                  description="Conocé los requisitos, aranceles, formularios y lugares de gestión para cada trámite en Luque."
                />

                {/* Buscador interactivo de trámites */}
                <div className="search-box-wrap" id="buscar">
                  <div className="search-field">
                    <Search size={20} className="search-field-icon" />
                    <input
                      id="search-input"
                      ref={searchInputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="¿Qué trámite estás buscando? (ej. registro de conducir, habilitación, obras, patentes...)"
                      aria-label="Buscar trámite municipal"
                    />
                    {query && (
                      <button
                        className="clear-search-btn"
                        onClick={() => setQuery('')}
                        aria-label="Borrar búsqueda"
                      >
                        ×
                      </button>
                    )}
                  </div>

                  {/* Categorías de filtro */}
                  <div className="category-filters" role="tablist" aria-label="Filtrar trámites por dependencia">
                    {categories.map((cat) => {
                      const count =
                        cat === 'Todos'
                          ? services.length
                          : services.filter((s) => s.tag.toLowerCase() === cat.toLowerCase()).length;
                      const isActive = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          className={`cat-pill ${isActive ? 'active' : ''}`}
                          onClick={() => setActiveCategory(cat)}
                          role="tab"
                          aria-selected={isActive}
                        >
                          <span>{cat}</span>
                          <span className="cat-count">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contador de resultados */}
                <div className="search-results-bar">
                  <span>
                    Mostrando <strong>{filteredServices.length}</strong> {filteredServices.length === 1 ? 'gestión' : 'gestiones'}
                    {activeCategory !== 'Todos' && ` en "${activeCategory}"`}
                    {query && ` para "${query}"`}
                  </span>
                  {(query || activeCategory !== 'Todos') && (
                    <button
                      className="btn-reset"
                      onClick={() => {
                        setQuery('');
                        setActiveCategory('Todos');
                      }}
                    >
                      Ver todas las gestiones
                    </button>
                  )}
                </div>

                {/* Grilla de trámites */}
                <div className="services-grid">
                  {filteredServices.map((s) => (
                    <div
                      className="service-item-card"
                      key={s.id}
                      onClick={() => setSelectedService(s)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedService(s);
                        }
                      }}
                    >
                      <div className="service-card-top">
                        <span className="service-icon-emoji" aria-hidden="true">{s.icon}</span>
                        <span className="service-category-badge">{s.tag}</span>
                      </div>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                      <div className="service-card-bottom">
                        <span className="service-action-link">
                          <span>Ver requisitos y horarios</span>
                          <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 3: GOBIERNO E INTENDENCIA MUNICIPAL */}
            <section className="mayor-section" id="gobierno" aria-label="Intendencia Municipal de Luque">
              <div className="container mayor-container">
                <div className="mayor-photo-wrap">
                  <img
                    src={mayorInfo.image}
                    alt={`Foto oficial de ${mayorInfo.name}`}
                    className="mayor-photo"
                    width="280"
                    height="340"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="mayor-badge-seal">
                    <img src="/escudo-luque.png" alt="Sello de Luque" width="28" height="28" />
                    <span>ADMINISTRACIÓN MUNICIPAL</span>
                  </div>
                </div>

                <div className="mayor-content">
                  <span className="eyebrow-accent">GOBIERNO LOCAL · CIUDAD DE LUQUE</span>
                  <h2>{mayorInfo.name}</h2>
                  <span className="mayor-position">{mayorInfo.title}</span>
                  
                  <blockquote className="mayor-quote">
                    {mayorInfo.quote}
                  </blockquote>

                  <div className="mayor-commitments">
                    <div className="commitment-item">
                      <FileCheck2 size={18} className="commitment-icon" />
                      <div>
                        <strong>Gobierno Transparente</strong>
                        <small>Rendición de cuentas continua y control interno MECIP</small>
                      </div>
                    </div>
                    <div className="commitment-item">
                      <UserCheck size={18} className="commitment-icon" />
                      <div>
                        <strong>Cercanía con los Barrios</strong>
                        <small>Atención a comisiones vecinales y presencia en territorio</small>
                      </div>
                    </div>
                  </div>

                  <div className="mayor-actions">
                    <a
                      href="#junta-municipal"
                      className="btn btn-navy"
                    >
                      <span>Ver Junta Municipal de Luque</span>
                      <ChevronRight size={15} />
                    </a>
                    <a
                      href="#directores"
                      className="btn btn-outline-navy"
                    >
                      <span>Gabinete de Directores</span>
                      <ChevronRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 4: LA CIUDAD (HISTORIA, PATRIMONIO Y COMUNIDAD) */}
            <section className="city-heritage-section" id="ciudad">
              <div className="heritage-grid">
                <div className="heritage-image-box">
                  <img
                    src="/santuario-luque-opt.jpg"
                    alt="Santuario Nuestra Señora del Rosario en el centro de Luque"
                    loading="lazy"
                    decoding="async"
                    width="900"
                    height="600"
                  />
                  <div className="heritage-image-caption">
                    <b>SANTUARIO NUESTRA SEÑORA DEL ROSARIO</b>
                    <span>Patrimonio arquitectónico, histórico y cultural de Luque</span>
                  </div>
                </div>

                <div className="heritage-text-box">
                  <span className="eyebrow-accent">IDENTIDAD, HISTORIA Y CULTURA</span>
                  <h2>Luque: Cuna de la música, el arte de la filigrana y la tradición</h2>
                  <p>
                    Sede de la histórica primera estación de tren del Paraguay en 1861 y cuna de maestros artesanos,
                    Luque es la tercera ciudad más importante de la República.
                  </p>
                  <p>
                    Reconocida por sus orfebres en <strong>filigrana de oro y plata</strong>, la fabricación artesanal de
                    <strong> arpas y guitarras</strong>, y la inquebrantable pasión auriazul de su pueblo.
                  </p>

                  <div className="stats-cards-grid">
                    {municipalStats.map((st) => (
                      <div key={st.label} className="stat-box">
                        <b>{st.value}</b>
                        <span className="stat-title">{st.label}</span>
                        <small>{st.desc}</small>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '1.8rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href="#historia" className="btn btn-navy">
                      <span>Ver Historia Completa</span>
                      <ChevronRight size={15} />
                    </a>
                    <a href="#lugares-historicos" className="btn btn-outline-navy">
                      <span>Lugares y Monumentos</span>
                      <ChevronRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 5: NOTICIAS Y COMUNICADOS MUNICIPALES */}
            <section className="news-municipal-section section-pad" id="noticias">
              <div className="container">
                <SectionTitle
                  eyebrow="COMUNICACIÓN CIUDADANA"
                  title="Noticias y Actualidad Municipal"
                  description="Proyectos en marcha, avisos a la comunidad y actividades culturales en los barrios de Luque."
                />

                <div className="news-articles-grid">
                  {news.map((n) => (
                    <article className="news-item-card" key={n.title}>
                      <a
                        href={n.link || '#noticias'}
                        className="news-item-image-wrap"
                        aria-label={`Leer artículo: ${n.title}`}
                      >
                        <img
                          src={n.image}
                          alt={n.title}
                          loading="lazy"
                          decoding="async"
                          width="600"
                          height="380"
                        />
                        <span className="news-read-pill">{n.category}</span>
                      </a>
                      <div className="news-item-body">
                        <div className="news-date-row">
                          <CalendarDays size={13} />
                          <small>{n.date} · {n.readTime}</small>
                        </div>
                        <h3>{n.title}</h3>
                        <p>{n.summary}</p>
                        <a className="news-read-more" href={n.link || '#noticias'}>
                          <span>Leer comunicado</span>
                          <ChevronRight size={15} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 6: TRANSPARENCIA Y CONTROL PÚBLICO */}
            <section className="transparency-gov-section" id="transparencia">
              <div className="container transparency-container">
                <div className="transparency-intro">
                  <div className="transparency-badge">
                    <ShieldCheck size={18} />
                    <span>GOBIERNO ABIERTO Y TRANSPARENCIA ACTIVA</span>
                  </div>
                  <h2>Control Institucional y Acceso a la Información</h2>
                  <p>
                    Garantizamos el cumplimiento de la <strong>Ley 5282/2014</strong> de Libre Acceso Ciudadano a la Información,
                    el destino de los fondos del <strong>FONACIDE</strong> y la rendición periódica del presupuesto municipal.
                  </p>
                  <div className="transparency-buttons">
                    <a
                      className="btn btn-gold"
                      href="#patip"
                    >
                      <span>Portal MECIP y Auditorías</span>
                      <ChevronRight size={15} />
                    </a>
                    <a
                      className="btn btn-transparency"
                      href="#fonacide"
                    >
                      <span>Consejo FONACIDE</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="transparency-links-panel">
                  <a href="#patip" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Control Interno MECIP</b>
                      <small>Informes del Modelo Estándar de Control Interno para Instituciones Públicas</small>
                    </div>
                    <ArrowUpRight className="transparency-row-arrow" size={18} />
                  </a>
                  <a href="#ley-5189" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Ley 5189/14 (Nóminas y Salarios)</b>
                      <small>Publicación mensual de remuneraciones, viáticos y nómina de funcionarios</small>
                    </div>
                    <ArrowUpRight className="transparency-row-arrow" size={18} />
                  </a>
                  <a href="https://www.contrataciones.gov.py/" target="_blank" rel="noreferrer" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Licitaciones y Contrataciones (DNCP)</b>
                      <small>Procesos de compras públicas transparentes para obras y suministros ↗</small>
                    </div>
                    <ExternalLink className="transparency-row-arrow" size={18} />
                  </a>
                  <a href="#ordenanzas-municipales" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Ordenanzas y Resoluciones</b>
                      <small>Normativas de tránsito, ordenamiento territorial y tributos vigentes</small>
                    </div>
                    <ArrowUpRight className="transparency-row-arrow" size={18} />
                  </a>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 7: CONTACTO Y SEDE MUNICIPAL */}
            <section className="contact-gov-section section-pad" id="contacto">
              <div className="container">
                <SectionTitle
                  eyebrow="ATENCIÓN AL VECINO"
                  title="Sede Municipal y Horarios de Atención"
                  description="Conocé las vías oficiales de contacto, mesa de entrada y ubicación de la Municipalidad de Luque."
                />

                <div className="contact-boxes-grid">
                  <a
                    href="https://maps.google.com/?q=Municipalidad+de+Luque+Guillermo+Leoz"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-box contact-box-link"
                  >
                    <div className="contact-box-icon">
                      <MapPin size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Sede Central</b>
                      <small>Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque</small>
                      <span className="contact-link-action">Abrir mapa en Google Maps ↗</span>
                    </div>
                  </a>

                  <div className="contact-box">
                    <div className="contact-box-icon">
                      <Clock3 size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Horario de Atención y Cajas</b>
                      <small>Lunes a viernes de 07:00 a 13:00 hs | Sábados de 07:00 a 11:00 hs</small>
                      <span className="contact-note-tag">Mesa de Entrada y Tránsito abiertas</span>
                    </div>
                  </div>

                  <a href="tel:+59521642215" className="contact-box contact-box-link">
                    <div className="contact-box-icon">
                      <Phone size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Central Telefónica</b>
                      <small>+59521 642-215 int.161 / (021) 642 217</small>
                      <span className="contact-link-action">Llamar a la central ↗</span>
                    </div>
                  </a>

                  <div className="contact-box">
                    <div className="contact-box-icon">
                      <Mail size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Mesa de Entrada y Correo</b>
                      <small>Consultas y expedientes institucionales</small>
                      <span className="contact-note-tag">contacto@luque.gov.py</span>
                    </div>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <>
      {/* Cabecera institucional moderna con menú y enlaces reales de Luque */}
      <Header onOpenSearch={() => setSearchModalOpen(true)} />

      <main id="main-content">
        {renderViewContent()}
      </main>

      {/* FOOTER INSTITUCIONAL CON ESCUDO Y ENLACES OFICIALES */}
      <footer className="footer-gov">
        <div className="container footer-gov-top">
          <div className="footer-brand-column">
            <div className="footer-brand-header">
              <img
                src="/escudo-luque.png"
                alt="Escudo Municipal de Luque"
                className="footer-escudo"
                width="48"
                height="48"
              />
              <div className="footer-brand-title">
                <b>SOMOS LUQUE</b>
                <small>Municipalidad de Luque · República del Paraguay</small>
              </div>
            </div>
            <p className="footer-text">
              Portal ciudadano de la Municipalidad de Luque. Comprometidos con el desarrollo urbano,
              la preservación de nuestra cultura y la transparencia al servicio de cada habitante luqueño.
            </p>
          </div>

          <div className="footer-links-column">
            <h4>Secciones del Portal</h4>
            <ul>
              <li><a href="#historia">Historia de Luque</a></li>
              <li><a href="#lugares-historicos">Lugares Históricos</a></li>
              <li><a href="#barrios">Barrios y Compañías</a></li>
              <li><a href="#recreacion">Espacios Públicos</a></li>
              <li><a href="#eventos">Eventos y Festividades</a></li>
              <li><a href="#mercados-ferias">Mercados y Ferias</a></li>
              <li><a href="#intendente">Intendente Municipal</a></li>
              <li><a href="#junta-municipal">Junta Municipal</a></li>
              <li><a href="#ordenanzas-municipales">Transparencia y FONACIDE</a></li>
            </ul>
          </div>

          <div className="footer-links-column">
            <h4>Enlaces del Estado</h4>
            <ul>
              <li><a href="https://informacionpublica.paraguay.gov.py/" target="_blank" rel="noreferrer">Portal de Información Pública ↗</a></li>
              <li><a href="https://www.contrataciones.gov.py/" target="_blank" rel="noreferrer">Contrataciones Públicas (DNCP) ↗</a></li>
              <li><a href="https://www.contraloria.gov.py/" target="_blank" rel="noreferrer">Contraloría General (CGR) ↗</a></li>
              <li><a href="https://www.policianacional.gov.py/" target="_blank" rel="noreferrer">Policía Nacional ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-gov-bottom">
          <div className="container footer-gov-bottom-inner">
            <span>© {new Date().getFullYear()} Municipalidad de Luque. Portal Ciudadano Optimizado.</span>
            <span>Luque, Departamento Central · Paraguay</span>
          </div>
        </div>
      </footer>

      {/* Modal emergente de búsqueda en pantalla completa */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectService={(service) => setSelectedService(service)}
      />

      {/* Modal interactivo de requisitos y documentación de trámites */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      {/* Modal local del Manual de Funciones */}
      {manualModalOpen && (
        <div
          className="resolucion-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manual-funciones-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setManualModalOpen(false);
          }}
        >
          <div className="resolucion-modal-container gestion-detail-modal">
            <div className="resolucion-modal-header">
              <div>
                <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', textTransform: 'uppercase' }}>
                  DOCUMENTO INSTITUCIONAL
                </span>
                <h3 id="manual-funciones-title">Manual de Funciones de la Municipalidad de Luque</h3>
              </div>
              <button
                type="button"
                className="resolucion-modal-close"
                onClick={() => setManualModalOpen(false)}
                aria-label="Cerrar Manual de Funciones"
              >
                <X size={20} />
              </button>
            </div>
            <div className="resolucion-modal-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.86rem', color: '#475569', fontWeight: 600 }}>
                  Descripciones de cargos y funciones — Repositorio local del portal
                </span>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <a
                    href="./documentos/manual-de-funciones.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-source-doc"
                  >
                    <Eye size={14} />
                    <span>Abrir PDF en pestaña</span>
                  </a>
                  <a
                    href="./documentos/manual-de-funciones.pdf"
                    download="Manual_de_Funciones_Municipalidad_Luque.pdf"
                    className="btn-download-doc"
                  >
                    <Download size={14} />
                    <span>Descargar PDF</span>
                  </a>
                </div>
              </div>
              <div className="gestion-pdf-viewer-frame">
                <iframe
                  src="./documentos/manual-de-funciones.pdf"
                  title="Manual de Funciones de la Municipalidad de Luque"
                  style={{ width: '100%', height: '500px', border: 0, display: 'block' }}
                />
              </div>
            </div>
            <div className="modal-footer" style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', marginTop: 0 }}>
              <button type="button" className="btn btn-outline-dark" onClick={() => setManualModalOpen(false)}>
                Cerrar
              </button>
              <a
                href="./documentos/manual-de-funciones.pdf"
                download="Manual_de_Funciones_Municipalidad_Luque.pdf"
                className="btn btn-navy"
              >
                <Download size={15} />
                <span>Descargar Manual de Funciones</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Botón flotante para volver arriba */}
      {showScrollTop && (
        <button
          className="scroll-top-floating"
          onClick={scrollToTop}
          aria-label="Volver arriba"
          title="Volver arriba"
        >
          <ChevronUp size={22} />
        </button>
      )}
    </>
  );
}
