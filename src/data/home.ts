import {
  BarChart3,
  BookOpen,
  Building2,
  FileText,
  Files,
  Globe,
  Handshake,
  ImageIcon,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SEMANA_REGULATEL_2026_CAROUSEL_ITEM } from "./semanaRegulatel2026";

export interface KPIItem {
  value: string;
  label: string;
  description: string;
}

/** Cifras por año para la sección REGULATEL EN CIFRAS (selector de año + count-up) */
export interface CifrasAnuales {
  gruposTrabajo: number;
  comitesEjecutivos: number;
  revistaDigital: number;
  paises: number;
}

export const cifrasPorAno: Record<number, CifrasAnuales> = {
  2026: {
    gruposTrabajo: 9,
    comitesEjecutivos: 2,
    revistaDigital: 1,
    paises: 23,
  },
  2025: {
    paises: 23,
    gruposTrabajo: 8,
    comitesEjecutivos: 10,
    revistaDigital: 4,
  },
};

/** Configuración por año de cada tarjeta: título, subtítulo, fuente clicable. value se obtiene de cifrasPorAno/admin. */
export interface CifraCardConfig {
  key: keyof CifrasAnuales;
  title: string;
  subtitle: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const cifrasCardsConfig: Record<number, CifraCardConfig[]> = {
  2026: [
    {
      key: "gruposTrabajo",
      title: "GRUPOS DE TRABAJO",
      subtitle: "Equipos técnicos activos en agenda regional.",
      sourceLabel: "Plan de trabajo y estructura",
      sourceUrl: "/documents/Plan-Trabajo-REGULATEL-2026.pdf",
    },
    {
      key: "comitesEjecutivos",
      title: "COMITÉS EJECUTIVOS",
      subtitle: "Instancias de coordinación institucional.",
      sourceLabel: "Estructura y actas",
      sourceUrl: "/gestion?tipo=planes-actas",
    },
    {
      key: "revistaDigital",
      title: "REVISTA DIGITAL",
      subtitle: "Publicación periódica de avances.",
      sourceLabel: "Revista Digital REGULATEL",
      sourceUrl: "/gestion?tipo=revista",
    },
    {
      key: "paises",
      title: "PAÍSES MIEMBROS",
      subtitle: "Miembros de REGULATEL en la región.",
      sourceLabel: "Actas de Asamblea Plenaria",
      sourceUrl: "/documents/Acta-27-Asamblea-Plenaria-Regulatel.pdf",
    },
  ],
  2025: [
    {
      key: "paises",
      title: "PAÍSES MIEMBROS",
      subtitle: "Actualizado: 12/2025",
      sourceLabel: "Acta 27ª Asamblea Plenaria",
      sourceUrl: "/documents/Acta-27-Asamblea-Plenaria-Regulatel.pdf",
    },
    {
      key: "gruposTrabajo",
      title: "GRUPOS DE TRABAJO ACTIVOS",
      subtitle: "Actualizado: 12/2025",
      sourceLabel: "Plan de trabajo 2026",
      sourceUrl: "/documents/Plan-Trabajo-REGULATEL-2026.pdf",
    },
    {
      key: "comitesEjecutivos",
      title: "COMITÉS EJECUTIVOS 2025",
      subtitle: "Actualizado: 12/2025",
      sourceLabel: "Balance Presidencia 2025",
      /* TODO: Conectar PDF cuando esté disponible. Mientras tanto enlace a gestión. */
      sourceUrl: "/gestion?tipo=planes-actas",
    },
    {
      key: "revistaDigital",
      title: "REVISTAS DIGITALES 2025",
      subtitle: "Actualizado: 12/2025",
      sourceLabel: "Revista Digital REGULATEL",
      sourceUrl: "/gestion?tipo=revista",
    },
  ],
};

/** Años disponibles, orden descendente (más reciente primero) */
export function getCifrasAnos(): number[] {
  return Object.keys(cifrasPorAno)
    .map(Number)
    .sort((a, b) => b - a);
}

export interface FeatureItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  todo?: string;
}

/** Estilo BEREC: Documents (2 botones) / Tools (enlaces + botón) / Paragraph (solo texto) */
export type BerecCardVariant = "documents" | "tools" | "paragraph";

export interface BerecCardButton {
  label: string;
  href: string;
  external?: boolean;
}

export interface BerecCardLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface BerecFeatureCard {
  /** Título del cuadro, mismo estilo BEREC (Documentos, Tools, etc.) */
  title: string;
  variant: BerecCardVariant;
  /** Para variant "documents": 2 botones magenta */
  buttons?: BerecCardButton[];
  /** Para variant "tools": enlaces en magenta + 1 botón */
  links?: BerecCardLink[];
  /** Para variant "paragraph": párrafo descriptivo */
  description?: string;
  /** Enlace "Ver más >" */
  seeMoreHref: string;
}

export interface HeroSlideItem {
  title: string;
  subtitle: string;
  imageUrl: string;
  /** Fecha en formato BEREC: "26 FEBRUARY 2026" */
  dateFormatted?: string;
  /** Categoría: "EVENTOS", "NOTICIAS", etc. */
  category?: string;
  /** Enlace del botón READ MORE */
  href?: string;
}

export const heroContent = {
  title: "REGULATEL",
  subtitle: "Foro Latinoamericano de Entes Reguladores de Telecomunicaciones.",
  primaryCta: {
    label: "Explorar recursos",
    href: "/recursos",
  },
  secondaryCta: {
    label: "Ver próximos eventos",
    href: "/eventos",
  },
};

/** Hero limpio (solo mensaje + CTAs): texto exacto y labels en mayúsculas */
export const heroClean = {
  eyebrow: "#conectando",
  title: "REGULATEL",
  subtitle:
    "Foro Latinoamericano de Entes Reguladores de Telecomunicaciones (creado en 1998).",
  primaryCta: { label: "EXPLORAR RECURSOS", href: "/recursos" },
  secondaryCta: { label: "VER PRÓXIMOS EVENTOS", href: "/eventos" },
};

/** Foto del traspaso de presidencia. Se muestra en el carrusel aunque la base aún no la tenga. */
export const TRASPASO_HERO_URL = "/eventos/29-asamblea-plenaria-2026/traspaso-presidencia-anacom.jpg";

export function isTraspasoHeroUrl(url: string): boolean {
  return url.includes("traspaso-presidencia-anacom");
}

/**
 * Pone la foto del traspaso al frente solo si la lista guardada no la incluye.
 * Si ya está, respeta el orden guardado para poder moverla a mano.
 */
export function withTraspasoSlide(urls: string[] | undefined): string[] {
  const list = (urls ?? []).map((url) => url.trim()).filter((url) => url.length > 0);
  if (list.some(isTraspasoHeroUrl)) return list;
  return [TRASPASO_HERO_URL, ...list];
}

/**
 * Al guardar, no escribe la foto del traspaso si nadie cambió el orden:
 * sigue saliendo por código y la base queda como estaba.
 */
export function coverUrlsForSave(displayed: string[], stored: string[]): string[] {
  const storedList = stored.map((url) => url.trim()).filter((url) => url.length > 0);
  const virtual = withTraspasoSlide(storedList);
  const unchanged =
    displayed.length === virtual.length && displayed.every((url, index) => url === virtual[index]);
  if (unchanged && !storedList.some(isTraspasoHeroUrl)) return storedList;
  return displayed;
}

/** Hero institucional/editorial: slideshow de imágenes o composición SVG + badge + título + 2 CTAs */
export const heroInstitucional = {
  /** Varias URLs = slideshow; imágenes en public/ (la del traspaso abre el carrusel) */
  coverImageUrls: [
    TRASPASO_HERO_URL,
    "/1a.jpg",
    "/2a.jpg",
    "/3a.jpg",
    "/4a.jpg",
    "/5a.jpg",
    "/6a.jpg",
    "/7a.jpg",
    "/8a.jpg",
  ] as string[],
  badge: "Presidencia 2026",
  title: "Cooperación regulatoria para una transformación digital",
  titleHighlight: "inclusiva y segura",
  description:
    "REGULATEL articula a los entes reguladores de telecomunicaciones de 23 países para promover la cooperación, el intercambio de experiencias y la armonización de políticas públicas en América Latina y Europa.",
  primaryCta: { label: "Ver plan de trabajo 2026", href: "/gestion?tipo=planes-actas&id=plan-2026" },
  secondaryCta: { label: "Acceder a documentos oficiales", href: "/gestion" },
};

/** Bullets de valor para el hero "Qué es REGULATEL" (above the fold) */
export const heroValueBullets = [
  "Cooperación regional entre entes reguladores",
  "Buenas prácticas y estándares del sector",
  "Conocimiento e intercambio técnico",
];

/** Hero superior BEREC-like: hashtag + título (2 líneas) */
export const heroHeadingBerec = {
  hashtag: "#conectando",
  title: "REGULATEL",
};

/** Item de la sección "Accesos principales" (icono + título + descripción corta + link) */
export interface AccessMainItem {
  title: string;
  shortDescription: string;
  href: string;
  icon: LucideIcon;
}

/** 6 accesos principales para la sección debajo del hero */
export const accessMainItems: AccessMainItem[] = [
  {
    title: "Banco de información",
    shortDescription: "Acceso centralizado a información técnica y regulatoria.",
    href: "/gestion?tipo=banco",
    icon: BarChart3,
  },
  {
    title: "Micrositio Buenas prácticas Power BI",
    shortDescription: "Indicadores internacionales REGULATEL y visualización Power BI (SUTEL).",
    href: "https://app.powerbi.com/view?r=eyJrIjoiNjgyNTZmMzEtMDgzZS00NDk4LTg1ZWUtY2VjZmIwYzE5N2I1IiwidCI6ImVjYzY2NjY1LTFiYjktNDgxOC04YWJjLWE0MDk0Njg5NDE3OCIsImMiOjR9",
    icon: BookOpen,
  },
  {
    title: "Documentos",
    shortDescription: "Documentos, planes de trabajo y actas.",
    href: "/gestion?tipo=documentos",
    icon: FileText,
  },
  {
    title: "Galería fotográfica",
    shortDescription: "Imágenes de eventos y actividades de REGULATEL.",
    href: "/galeria",
    icon: ImageIcon,
  },
  {
    title: "Revista Digital",
    shortDescription: "Ediciones con novedades y resultados de trabajo regional.",
    href: "/gestion?tipo=revista",
    icon: Newspaper,
  },
  {
    title: "Grupos de Trabajo",
    shortDescription: "Pilar clave para el plan de trabajo anual.",
    href: "/grupos-de-trabajo",
    icon: Users,
  },
  {
    title: "Miembros",
    shortDescription: "Entes reguladores miembros y puntos de contacto.",
    href: "/miembros",
    icon: Building2,
  },
];

/** Quick Links (Accesos principales): 4 tiles, orden Miembros → Buenas Prácticas → Banco de Información → Documentos */
export const quickLinks = [
  {
    label: "Miembros",
    href: "/miembros",
    icon: Users,
  },
  {
    label: "Buenas Prácticas Regulatorias",
    href: "/micrositio-buenas-practicas",
    icon: Globe,
  },
  {
    label: "Banco de Información de Telecomunicación",
    href: "https://sutel.go.cr/pagina/indicadores-internacionales-regulatel",
    icon: BarChart3,
    external: true,
  },
  {
    label: "Documentos",
    href: "/gestion",
    icon: Files,
  },
];

export const heroSlides: HeroSlideItem[] = [
  {
    title: "REGULATEL — Foro Latinoamericano de Entes Reguladores de Telecomunicaciones",
    subtitle: "CONECTANDO LA REGIÓN",
    imageUrl: "/images/homepage/slideshow/regulatel-1.jpg",
    dateFormatted: "",
    category: "",
    href: "/",
  },
  {
    title: "Foro Latinoamericano de Entes Reguladores de Telecomunicaciones — Desde 1998",
    subtitle: "INTERCAMBIO Y ARMONIZACIÓN REGULATORIA",
    imageUrl: "/images/homepage/slideshow/regulatel-2.jpg",
    dateFormatted: "",
    category: "",
    href: "/",
  },
  {
    title: "Cumbre REGULATEL, ASIET y COMTELCA — Conectando el futuro digital de la región",
    subtitle: "PUNTA CANA 2025",
    imageUrl: "/images/cumbre-regulatel-asiet-comtelca-2025.png",
    dateFormatted: "11 DICIEMBRE 2025",
    category: "EVENTOS",
    href: "/noticias/cumbre-regulatel-asiet-comtelca",
  },
  {
    title: "Cumbre REGULATEL - BEREC, Santa Cruz 2024",
    subtitle: "SANTA CRUZ 2024",
    imageUrl:
      "https://www.regulatel.org/sites/default/files/gallery/noticia-bolivia-sede-cumbre-regulatel-berec-2024.jpg",
    dateFormatted: "20-21 JUNIO 2024",
    category: "EVENTOS",
    href: "/eventos",
  },
  {
    title: "Reunión de Grupos de Trabajo — Cooperación regional e innovación",
    subtitle: "COOPERACIÓN REGIONAL",
    imageUrl:
      "https://www.regulatel.org/sites/default/files/gallery/noticia-reunion-grupos-trabajo-regulatel-2024.jpg",
    dateFormatted: "16 ABRIL 2024",
    category: "NOTICIAS",
    href: "/noticias",
  },
];

export const statsKpis: KPIItem[] = [
  {
    value: "9",
    label: "Grupos de trabajo",
    description: "Equipos técnicos activos en agenda regional.",
  },
  {
    value: "2",
    label: "Comités Ejecutivos",
    description: "Instancias de coordinación institucional.",
  },
  {
    value: "1",
    label: "Revista Digital",
    description: "Publicación periódica de avances.",
  },
  {
    value: "23",
    label: "Países",
    description: "Miembros de REGULATEL en la región.",
  },
];

export const featureCards: FeatureItem[] = [
  {
    title: "Banco de Información",
    description: "Acceso centralizado a información técnica y regulatoria del foro.",
    href: "/pendiente/banco-informacion",
    icon: Globe,
    todo: "TODO: Definir URL oficial del Banco de Información.",
  },
  {
    title: "Micrositio Buenas prácticas Power BI",
    description: "Indicadores internacionales REGULATEL y visualización Power BI (SUTEL).",
    href: "https://sutel.go.cr/pagina/indicadores-internacionales-regulatel",
    icon: Handshake,
  },
  {
    title: "Documentos",
    description: "Planes, actas y declaraciones institucionales disponibles para consulta.",
    href: "/gestion",
    icon: Files,
  },
  {
    title: "Revista Digital",
    description: "Ediciones con novedades, actividades y resultados de trabajo regional.",
    href: "/gestion",
    icon: Newspaper,
  },
  {
    title: "Grupos de Trabajo",
    description: "Conoce los grupos temáticos y su contribución a la cooperación regional.",
    href: "/grupos-de-trabajo",
    icon: BookOpen,
  },
  {
    title: "Miembros",
    description: "Entes reguladores miembros y puntos de contacto institucional.",
    href: "/miembros",
    icon: Users,
  },
];

/** 6 cuadros idénticos a BEREC: mismo sitio, size, font, mayúsculas/minúsculas, botones. */
export const berecFeatureCards: BerecFeatureCard[] = [
  {
    title: "Banco de información",
    variant: "documents",
    buttons: [
      { label: "BANCO DE INFORMACIÓN", href: "/pendiente/banco-informacion" },
      { label: "ACCESO A DATOS", href: "/pendiente/banco-informacion" },
    ],
    seeMoreHref: "/pendiente/banco-informacion",
  },
  {
    title: "Micrositio Buenas prácticas Power BI",
    variant: "tools",
    links: [
      { label: "INDICADORES REGULATEL", href: "https://sutel.go.cr/pagina/indicadores-internacionales-regulatel", external: true },
      { label: "POWER BI", href: "https://app.powerbi.com/view?r=eyJrIjoiNjgyNTZmMzEtMDgzZS00NDk4LTg1ZWUtY2VjZmIwYzE5N2I1IiwidCI6ImVjYzY2NjY1LTFiYjktNDgxOC04YWJjLWE0MDk0Njg5NDE3OCIsImMiOjR9", external: true },
    ],
    buttons: [
      { label: "VER INDICADORES SUTEL", href: "https://sutel.go.cr/pagina/indicadores-internacionales-regulatel", external: true },
    ],
    seeMoreHref: "https://sutel.go.cr/pagina/indicadores-internacionales-regulatel",
  },
  {
    title: "Documentos",
    variant: "documents",
    buttons: [
      { label: "DOCUMENTOS REGULATEL", href: "/gestion?tipo=documentos" },
      { label: "PLANES Y ACTAS", href: "/gestion?tipo=planes-actas" },
    ],
    seeMoreHref: "/gestion",
  },
  {
    title: "Revista Digital",
    variant: "paragraph",
    description:
      "Ediciones con novedades, actividades y resultados de trabajo regional. Descargue las ediciones de la Revista Digital REGULATEL.",
    seeMoreHref: "/gestion?tipo=revista",
  },
  {
    title: "Grupos de Trabajo",
    variant: "paragraph",
    description:
      "Forman un pilar clave de REGULATEL. Son esenciales para implementar el plan de trabajo anual. Conozca su rol, asignaciones y resultados.",
    seeMoreHref: "/grupos-de-trabajo",
  },
  {
    title: "Miembros",
    variant: "paragraph",
    description:
      "Entes reguladores miembros y puntos de contacto institucional. Conozca a los reguladores de la región.",
    seeMoreHref: "/miembros",
  },
];

export const featuredSummit = {
  title: "Cumbre Punta Cana 2025",
  description:
    "Encuentro regional de cooperación entre reguladores y actores del ecosistema digital para impulsar una agenda común.",
  href: "/noticias/cumbre-regulatel-asiet-comtelca",
  buttonLabel: "Ver Cumbre",
};

/** Items para el carrusel "Cumbres Destacadas" (featured hero con card overlay). Orden exacto del slider. */
export const featuredCarouselItems = [
  SEMANA_REGULATEL_2026_CAROUSEL_ITEM,
  {
    id: "cumbre-punta-cana",
    type: "eventos" as const,
    date: "11 de diciembre de 2025",
    title: "Cumbre Regulatel, Asiet, Comtelca",
    imageUrl: "/images/cumbre-regulatel-asiet-comtelca-2025-carousel.jpg?v=13",
    href: "/noticias/cumbre-regulatel-asiet-comtelca",
    ctaPrimaryLabel: "Ver Cumbre",
    location: "Punta Cana, Rep. Dom.",
    imagePosition: "center",
    imageFit: "cover" as const,
  },
  {
    id: "cumbre-regulatel-prai-2025",
    type: "eventos" as const,
    date: "13 de noviembre 2025",
    title: "Cumbre REGULATEL PRAI 2025",
    imageUrl: "/images/cumbre-regulatel-prai-2025-carousel.jpg?v=13",
    href: "https://prai.tv/inicio/cumbre-regulatel-prai-2025-reunio-a-reguladores-iberoamericanos-para-fortalecer-la-proteccion-de-la-ninez-en-entornos-digitales/",
    ctaPrimaryLabel: "Leer más",
    location: "Virtual a través de Microsoft Teams",
    imagePosition: "center",
    imageFit: "cover" as const,
  },
  {
    id: "berec-eapereg-regulatel",
    type: "eventos" as const,
    date: "5 de marzo de 2025",
    title: "Cumbre cuatrilateral BEREC, EaPeReg, REGULATEL y EMERG",
    imageUrl: "/images/cumbre-berec-cartagena-2026.jpg?v=4",
    href: "https://www.berec.europa.eu/en/events/four-lateral-berec-eapereg-regulatel-and-emerg-summit-0",
    ctaPrimaryLabel: "Leer más",
    location: "Barcelona, España",
    imageFit: "cover" as const,
  },
  {
    id: "regulatel-asiet-cartagena-dic-2024",
    type: "eventos" as const,
    date: "DIC 2024",
    title: "REGULATEL - ASIET Cartagena Dic 2024",
    imageUrl: "/images/cumbre-regulatel-ASIET.jpg?v=11",
    href: "https://www.crcom.gov.co/es/noticias/comunicado-prensa/cumbre-regulatel-asiet",
    ctaPrimaryLabel: "Leer más",
    imagePosition: "center",
    imageFit: "cover" as const,
  },
  {
    id: "berec-regulatel-bolivia-junio-2025",
    type: "eventos" as const,
    date: "JUN 2025",
    title: "BEREC - REGULATEL Bolivia Junio 2025",
    imageUrl: "/images/cumbre-berec-santa-cruz-2024.jpg",
    href: "/noticias/concluye-con-exito-la-historica-cumbre-regulatel-berec-en-bolivia-2024",
    ctaPrimaryLabel: "Leer más",
    imageFit: "cover" as const,
  },
];
