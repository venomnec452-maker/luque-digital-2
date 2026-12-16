import { useState, useEffect, useRef } from 'react';
import { X, Search, ArrowUpRight, FileText } from 'lucide-react';
import { services } from '../data/content.js';
import { gestionesDirecciones } from '../data/gestionesData.js';

const popularKeywords = [
  'Registro de conducir',
  'Habilitación de vehículos',
  'Ordenanza 05/2024',
  'Manual de funciones',
  'Organigrama',
  'PATIP',
  'Ley 5189/14',
  'Ley 7089/23',
  'FONACIDE',
];

const directDocuments = [
  { title: 'Manual de Funciones', href: '#ley-5282', type: 'Documento institucional local', keywords: 'organigrama estructura funciones municipalidad' },
  { title: 'Organigrama Municipal', href: '#directores', type: 'Estructura directiva', keywords: 'direcciones funcionarios cargos gobierno' },
  { title: 'Ordenanzas Municipales', href: '#ordenanzas-municipales', type: 'Normativa municipal', keywords: 'transito ordenamiento territorial tributos leyes' },
  { title: 'Consejo del FONACIDE', href: '#fonacide/plan-obras-priorizadas', type: 'Transparencia y Fondos' },
  { title: 'Presupuesto General', href: '#presupuesto-general', type: 'Finanzas públicas', keywords: 'presupuesto ingresos gastos ejecucion financiera' },
  { title: 'Denuncias o Consultas', href: '#denuncias-consultas', type: 'Transparencia y ciudadanía', keywords: 'reclamo formulario consulta queja' },
  { title: 'Normativas Legales Vigentes', href: '#ordenanzas-municipales', type: 'Marco legal municipal', keywords: 'leyes resoluciones ordenanzas reglamentos' },
  { title: 'PATIP - Matriz de Seguimiento', href: '#patip', type: 'Plan Anual de Transparencia', keywords: 'integridad participacion informacion publica' },
  { title: 'Ley 5189/14 - Salarios de Funcionarios', href: '#ley-5189', type: 'Nómina y remuneraciones', keywords: 'sueldos planilla funcionarios viaticos' },
  { title: 'Ley 5282/14 - Libre Acceso a la Información', href: '#ley-5282', type: 'Información pública', keywords: 'pdf documentos transparencia derecho ciudadano' },
  { title: 'Ley 7089/23 - Conflicto de Intereses', href: '#ley-7089', type: 'Régimen de integridad', keywords: 'declaracion jurada etica funcionarios' },
];

const portalSections = [
  { title: 'Inicio', href: '#inicio', type: 'Portal municipal', keywords: 'municipalidad luque tramites noticias servicios' },
  { title: 'Historia de Luque', href: '#historia', type: 'Ciudad', keywords: 'historia cultura tradicion estacion tren filigrana arpa' },
  { title: 'Lugares y edificios históricos', href: '#lugares-historicos', type: 'Ciudad', keywords: 'monumentos santuario iglesia museo turismo patrimonio' },
  { title: 'Barrios y compañías', href: '#barrios', type: 'Ciudad', keywords: 'barrios companias mapa zonas vecinos equipamiento' },
  { title: 'Recreación y espacios públicos', href: '#recreacion', type: 'Ciudad', keywords: 'plazas parques canchas deporte ciclovia actividades' },
  { title: 'Eventos y festividades', href: '#eventos', type: 'Ciudad', keywords: 'agenda cultura festivales actividades celebraciones' },
  { title: 'Mercados y ferias', href: '#mercados-ferias', type: 'Ciudad', keywords: 'mercado feria compras productores comerciantes' },
  { title: 'Intendente Municipal', href: '#intendente', type: 'Gobierno', keywords: 'intendencia intendente gabinete autoridad municipal' },
  { title: 'Junta Municipal y concejales', href: '#junta-municipal', type: 'Gobierno', keywords: 'junta concejales sesiones comisiones representantes' },
  { title: 'Direcciones municipales', href: '#directores', type: 'Gobierno', keywords: 'directores direcciones funcionarios areas cargos' },
  { title: 'Gestiones municipales', href: '#gestiones-municipales', type: 'Servicios ciudadanos', keywords: 'tramites requisitos habilitaciones patentes solicitudes' },
  { title: 'Denuncias y consultas', href: '#denuncias-consultas', type: 'Transparencia', keywords: 'denuncia reclamo consulta formulario ciudadania' },
  { title: 'Ordenanzas municipales', href: '#ordenanzas-municipales', type: 'Transparencia', keywords: 'ordenanza normativa ley reglamento transito tributos' },
  { title: 'Resoluciones municipales', href: '#resoluciones-municipales', type: 'Transparencia', keywords: 'resolucion intendencia documentos oficial' },
  { title: 'Consejo del FONACIDE', href: '#fonacide', type: 'Transparencia', keywords: 'fonacide escuelas obras fondos educacion' },
  { title: 'Presupuesto General', href: '#presupuesto-general', type: 'Transparencia', keywords: 'presupuesto ingresos gastos finanzas rendicion cuentas' },
  { title: 'PATIP', href: '#patip', type: 'Transparencia', keywords: 'plan anual integridad transparencia participacion' },
  { title: 'Ley 5189/14: Nómina salarial', href: '#ley-5189', type: 'Transparencia', keywords: 'salarios sueldos funcionarios planilla remuneraciones' },
  { title: 'Ley 5282/14: Acceso a la información', href: '#ley-5282', type: 'Transparencia', keywords: 'informacion publica documentos pdf transparencia solicitud' },
  { title: 'Ley 7089/23: Conflicto de intereses', href: '#ley-7089', type: 'Transparencia', keywords: 'conflicto intereses integridad declaracion jurada etica' },
];

const normalize = (value) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase();

const matchesEveryTerm = (item, searchTerm) => {
  const words = normalize(searchTerm).trim().split(/\s+/).filter(Boolean);
  const searchableText = normalize([item.title, item.type, item.keywords, item.description].filter(Boolean).join(' '));
  return words.every((word) => searchableText.includes(word));
};

const managementSearchItems = gestionesDirecciones.flatMap((direccion) =>
  direccion.items.map((item) => ({
    title: item.title,
    type: direccion.shortTitle || direccion.title,
    description: JSON.stringify(item),
    href: `#gestiones-municipales/${item.id}`,
  })),
);

const sourceRouteMap = [
  ['BarriosPage', 'Barrios y compañías', '#barrios'],
  ['EventosPage', 'Eventos y festividades', '#eventos'],
  ['GestionesPage', 'Gestiones municipales', '#gestiones-municipales'],
  ['GobiernoPage', 'Gobierno municipal', '#intendente'],
  ['HistoriaPage', 'Historia de Luque', '#historia'],
  ['LugaresHistoricosPage', 'Lugares históricos', '#lugares-historicos'],
  ['MercadosFeriasPage', 'Mercados y ferias', '#mercados-ferias'],
  ['RecreacionPage', 'Recreación y espacios públicos', '#recreacion'],
  ['TransparenciaPage', 'Portal de Transparencia', '#ordenanzas-municipales'],
  ['gestionesData', 'Gestiones municipales', '#gestiones-municipales'],
  ['content.js', 'Inicio y trámites ciudadanos', '#inicio'],
  ['App.jsx', 'Portal municipal de Luque', '#inicio'],
];

const portalSourceFiles = import.meta.glob(
  ['../App.jsx', '../data/*.js', '../pages/*.jsx', '../components/*.jsx'],
  { eager: true, query: '?raw', import: 'default' },
);

const completeContentIndex = Object.entries(portalSourceFiles)
  .map(([path, content]) => {
    const route = sourceRouteMap.find(([fragment]) => path.includes(fragment));
    return route
      ? { title: route[1], href: route[2], type: 'Contenido del portal', description: content }
      : null;
  })
  .filter(Boolean);

export default function SearchModal({ isOpen, onClose, onSelectService }) {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setSearchTerm('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanTerm = searchTerm.trim();

  const matchingServices = cleanTerm
    ? services.filter((service) => matchesEveryTerm({
      ...service,
      keywords: `${service.tag} ${service.location} ${service.schedule} ${service.requirements.join(' ')}`,
    }, cleanTerm))
    : [];

  const matchingDocs = cleanTerm
    ? directDocuments.filter((document) => matchesEveryTerm(document, cleanTerm))
    : [];

  const matchingSections = cleanTerm
    ? portalSections.filter((section) => matchesEveryTerm(section, cleanTerm))
    : [];

  const matchingManagementItems = cleanTerm
    ? managementSearchItems.filter((item) => matchesEveryTerm(item, cleanTerm))
    : [];

  const existingRoutes = new Set([
    ...matchingSections.map((item) => item.href),
    ...matchingDocs.map((item) => item.href),
    ...matchingManagementItems.map((item) => item.href),
  ]);

  const matchingPageContent = cleanTerm
    ? completeContentIndex.filter(
      (item, index, items) => matchesEveryTerm(item, cleanTerm)
        && !existingRoutes.has(item.href)
        && items.findIndex((candidate) => candidate.href === item.href) === index,
    )
    : [];

  return (
    <div
      className="search-modal active"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Buscador del portal municipal"
    >
      <button
        className="search-close"
        onClick={onClose}
        aria-label="Cerrar buscador"
      >
        <X size={28} />
      </button>

      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrap">
          <Search size={24} className="search-modal-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="¿Qué trámite, ordenanza o documento buscás?..."
            aria-label="Campo de búsqueda"
          />
        </div>

        {/* Términos populares y atajos */}
        {!cleanTerm && (
          <div className="search-keywords">
            <span>Búsquedas frecuentes:</span>
            {popularKeywords.map((kw) => (
              <button
                key={kw}
                className="kw-tag-btn"
                onClick={() => setSearchTerm(kw)}
              >
                {kw}
              </button>
            ))}
          </div>
        )}

        {/* Resultados en tiempo real si el usuario escribe */}
        {cleanTerm && (
          <div className="search-live-results">
            {matchingSections.length > 0 && (
              <div className="results-group">
                <span className="results-group-title">Secciones del Portal</span>
                {matchingSections.map((section) => (
                  <a
                    key={section.href}
                    href={section.href}
                    onClick={onClose}
                    className="live-result-item"
                  >
                    <div className="live-result-info">
                      <FileText size={16} className="live-icon" />
                      <div>
                        <b>{section.title}</b>
                        <small>{section.type}</small>
                      </div>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            )}

            {matchingDocs.length > 0 && (
              <div className="results-group">
                <span className="results-group-title">Documentos y Normativas Oficiales</span>
                {matchingDocs.map((doc) => (
                  <a
                    key={doc.title}
                    href={doc.href}
                    onClick={onClose}
                    className="live-result-item"
                  >
                    <div className="live-result-info">
                      <FileText size={16} className="live-icon" />
                      <div>
                        <b>{doc.title}</b>
                        <small>{doc.type}</small>
                      </div>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            )}

            {matchingServices.length > 0 && (
              <div className="results-group">
                <span className="results-group-title">Trámites y Servicios Ciudadanos</span>
                {matchingServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="live-result-item clickable"
                    onClick={() => {
                      onClose();
                      onSelectService(srv);
                    }}
                  >
                    <div className="live-result-info">
                      <span className="live-emoji">{srv.icon}</span>
                      <div>
                        <b>{srv.title}</b>
                        <small>{srv.tag} · {srv.schedule}</small>
                      </div>
                    </div>
                    <span className="btn-view-pill">Ver requisitos</span>
                  </div>
                ))}
              </div>
            )}

            {matchingManagementItems.length > 0 && (
              <div className="results-group">
                <span className="results-group-title">Gestiones municipales</span>
                {matchingManagementItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={onClose} className="live-result-item">
                    <div className="live-result-info">
                      <FileText size={16} className="live-icon" />
                      <div>
                        <b>{item.title}</b>
                        <small>{item.type}</small>
                      </div>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            )}

            {matchingPageContent.length > 0 && (
              <div className="results-group">
                <span className="results-group-title">Contenido del portal</span>
                {matchingPageContent.map((item) => (
                  <a key={item.href} href={item.href} onClick={onClose} className="live-result-item">
                    <div className="live-result-info">
                      <FileText size={16} className="live-icon" />
                      <div>
                        <b>{item.title}</b>
                        <small>{item.type}</small>
                      </div>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            )}

            {matchingSections.length === 0 && matchingDocs.length === 0 && matchingServices.length === 0 && matchingManagementItems.length === 0 && matchingPageContent.length === 0 && (
              <div className="no-live-results">
                <p>No se encontraron resultados para <strong>"{searchTerm}"</strong>.</p>
                <small>Probá con términos como "licencia", "barrio", "ordenanza" o "presupuesto".</small>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
