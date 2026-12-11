import { tx, sh, ln, im, type TemplateDef } from './helpers'

const ASSET_BASE = '/youluno-express/tpl-assets'

/**
 * Modelos reais de Thumbnail YouTube 16:9 (1280×720) do Youluno Express.
 * Cada modelo combina fotografia/cenário 3D real em camada editável com
 * tipografia viral, selos, setas e cards do YouTube Studio 100% editáveis.
 */
export const COLLECTION_YOULUNO: TemplateDef[] = [
  // 1. MONETIZOU COM 1 VÍDEO — Canal Dark com IA Grátis (estilo viral BR)
  {
    slug: 'yt-canal-dark-monetizou',
    name: 'Monetizou com 1 Vídeo (Canal Dark)',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'new',
    pages: [
      {
        id: 'p1',
        background: '#09090B',
        elements: [
          im(`${ASSET_BASE}/tpl-canal-dark.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto de Fundo (Criador)',
          }),
          // Faixa vermelha superior
          sh('rect', {
            x: 0, y: 0, width: 1280, height: 124, fill: '#DC2626', radius: 0, name: 'Faixa Superior Vermelha',
          }),
          tx({
            x: 24, y: 12, width: 1232, height: 100,
            text: 'MONETIZOU COM 1 VÍDEO',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 90, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', letterSpacing: 1,
            name: 'Título Faixa Superior',
          }),
          // Linha 1: NOVO CANAL DARK
          tx({
            x: 28, y: 142, width: 250, height: 102,
            text: 'NOVO',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 92, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', name: 'Texto NOVO',
          }),
          tx({
            x: 266, y: 142, width: 520, height: 102,
            text: 'CANAL DARK',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 92, fontWeight: 900,
            fill: '#FACC15', align: 'left', name: 'Texto CANAL DARK',
          }),
          // Linha 2: COM IA GRÁTIS
          tx({
            x: 28, y: 246, width: 210, height: 102,
            text: 'COM',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 92, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', name: 'Texto COM',
          }),
          tx({
            x: 230, y: 246, width: 520, height: 102,
            text: 'IA GRÁTIS',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 92, fontWeight: 900,
            fill: '#22C55E', align: 'left', name: 'Texto IA GRÁTIS',
          }),
          // Tarja branca FÁCIL DE REPLICAR
          sh('rect', {
            x: 24, y: 368, width: 700, height: 106, fill: '#FFFFFF', radius: 18, name: 'Fundo Tarja Branca',
          }),
          tx({
            x: 40, y: 382, width: 668, height: 82,
            text: 'FÁCIL DE REPLICAR',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 74, fontWeight: 900,
            fill: '#09090B', align: 'center', name: 'Texto FÁCIL DE REPLICAR',
          }),
          // Card YouTube Studio Receita estimada
          sh('rect', {
            x: 34, y: 506, width: 520, height: 176, fill: '#18181B',
            stroke: '#22C55E', strokeWidth: 5, radius: 24, name: 'Card Receita YouTube Studio',
          }),
          tx({
            x: 68, y: 528, width: 320, height: 34,
            text: 'Receita estimada  ⓘ',
            fontFamily: 'Inter, sans-serif', fontSize: 24, fontWeight: 600,
            fill: '#D4D4D8', align: 'left', name: 'Rótulo Receita',
          }),
          tx({
            x: 68, y: 576, width: 380, height: 74,
            text: 'R$ 11.357,99',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 54, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', name: 'Valor Receita',
          }),
          sh('ellipse', {
            x: 454, y: 574, width: 68, height: 68, fill: '#22C55E', name: 'Círculo Seta Alta',
          }),
          tx({
            x: 454, y: 582, width: 68, height: 54,
            text: '↑', fontFamily: 'Inter, sans-serif', fontSize: 44, fontWeight: 900,
            fill: '#052E16', align: 'center', name: 'Ícone Seta Alta',
          }),
        ],
      },
    ],
  },

  // 2. MONETIZADO EM -10 DIAS — Gato com Dinheiro (estilo meme viral)
  {
    slug: 'yt-monetizado-10-dias',
    name: 'Monetizado em -10 Dias (Meme Gato)',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'new',
    pages: [
      {
        id: 'p1',
        background: '#FFFFFF',
        elements: [
          im(`${ASSET_BASE}/tpl-gato-dinheiro.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Gato com Notas',
          }),
          // Título gigante preto no topo
          tx({
            x: 24, y: 12, width: 1232, height: 118,
            text: 'monetizado em -10 dias',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 94, fontWeight: 900,
            fill: '#0A0A0A', align: 'center', letterSpacing: -2,
            name: 'Headline Principal',
          }),
          // Sublinhado vermelho expressivo
          sh('rect', {
            x: 640, y: 122, width: 570, height: 14, fill: '#EF4444', radius: 7, rotation: -1,
            name: 'Sublinhado Vermelho',
          }),
          // Seta vermelha apontando para o card de receita
          ln({
            x: 390, y: 240, width: 270, height: 80, stroke: '#EF4444', strokeWidth: 16,
            endArrow: true, rotation: -14, name: 'Seta Vermelha',
          }),
          // Card YouTube Studio Receita estimada
          sh('rect', {
            x: 684, y: 162, width: 390, height: 166, fill: '#1C1C1E',
            radius: 26, name: 'Card YouTube Studio',
          }),
          tx({
            x: 716, y: 188, width: 326, height: 32,
            text: 'Receita estimada  🕒',
            fontFamily: 'Inter, sans-serif', fontSize: 22, fontWeight: 500,
            fill: '#D4D4D8', align: 'center', name: 'Rótulo Receita',
          }),
          tx({
            x: 704, y: 230, width: 350, height: 68,
            text: 'R$ 3.366,40',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 50, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', name: 'Valor Receita',
          }),
          // Cards de métricas/nichos à direita (editáveis)
          sh('rect', {
            x: 540, y: 374, width: 690, height: 296, fill: '#F4F4F5',
            stroke: '#E4E4E7', strokeWidth: 3, radius: 22, name: 'Quadro de Resultados',
          }),
          tx({
            x: 570, y: 398, width: 630, height: 42,
            text: 'NICHO VALIDADO · ALTO RPM',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 28, fontWeight: 900,
            fill: '#18181B', align: 'center', name: 'Título Quadro',
          }),
          sh('rect', {
            x: 572, y: 458, width: 196, height: 178, fill: '#FFFFFF',
            stroke: '#D4D4D8', strokeWidth: 2, radius: 16, name: 'Card 1',
          }),
          tx({
            x: 584, y: 486, width: 172, height: 60,
            text: '142K', fontFamily: 'Impact, sans-serif', fontSize: 50, fontWeight: 900,
            fill: '#EF4444', align: 'center', name: 'Métrica 1',
          }),
          tx({
            x: 584, y: 562, width: 172, height: 44,
            text: 'Views em 7d', fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 700,
            fill: '#3F3F46', align: 'center', name: 'Legenda 1',
          }),
          sh('rect', {
            x: 788, y: 458, width: 196, height: 178, fill: '#FFFFFF',
            stroke: '#D4D4D8', strokeWidth: 2, radius: 16, name: 'Card 2',
          }),
          tx({
            x: 800, y: 486, width: 172, height: 60,
            text: '11,8%', fontFamily: 'Impact, sans-serif', fontSize: 50, fontWeight: 900,
            fill: '#16A34A', align: 'center', name: 'Métrica 2',
          }),
          tx({
            x: 800, y: 562, width: 172, height: 44,
            text: 'CTR Médio', fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 700,
            fill: '#3F3F46', align: 'center', name: 'Legenda 2',
          }),
          sh('rect', {
            x: 1004, y: 458, width: 196, height: 178, fill: '#FFFFFF',
            stroke: '#D4D4D8', strokeWidth: 2, radius: 16, name: 'Card 3',
          }),
          tx({
            x: 1016, y: 486, width: 172, height: 60,
            text: 'R$ 24', fontFamily: 'Impact, sans-serif', fontSize: 50, fontWeight: 900,
            fill: '#18181B', align: 'center', name: 'Métrica 3',
          }),
          tx({
            x: 1016, y: 562, width: 172, height: 44,
            text: 'RPM / 1K', fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 700,
            fill: '#3F3F46', align: 'center', name: 'Legenda 3',
          }),
        ],
      },
    ],
  },

  // 3. CANAL DESMONETIZADO → RECEITA — Meme Dois Gatos (estilo viral BR)
  {
    slug: 'yt-desmonetizado-viral',
    name: 'Desmonetizado → Receita (Meme Gatos)',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'new',
    pages: [
      {
        id: 'p1',
        background: '#FFFFFF',
        elements: [
          im(`${ASSET_BASE}/tpl-gatos-meme.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Gatos Meme',
          }),
          // Aviso do YouTube Studio (centro-esquerda)
          sh('rect', {
            x: 224, y: 84, width: 492, height: 590, fill: '#FFFFFF',
            stroke: '#E4E4E7', strokeWidth: 2, radius: 18, name: 'Card Aviso Desmonetização',
          }),
          tx({
            x: 248, y: 104, width: 448, height: 96,
            text: 'Seu canal não pode\natualmente gerar receita',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 34, fontWeight: 900,
            fill: '#0A0A0A', align: 'left', lineHeight: 1.15, name: 'Título Aviso',
          }),
          sh('rect', {
            x: 394, y: 230, width: 150, height: 150, fill: '#FFF7ED',
            stroke: '#F97316', strokeWidth: 6, radius: 24, name: 'Ícone Alerta Fundo',
          }),
          tx({
            x: 394, y: 262, width: 150, height: 90,
            text: '⚠', fontFamily: 'Inter, sans-serif', fontSize: 72, fontWeight: 900,
            fill: '#EA580C', align: 'center', name: 'Ícone Alerta',
          }),
          tx({
            x: 248, y: 410, width: 444, height: 34,
            text: 'O que aconteceu?',
            fontFamily: 'Inter, sans-serif', fontSize: 24, fontWeight: 800,
            fill: '#18181B', align: 'left', name: 'Subtítulo Aviso',
          }),
          tx({
            x: 248, y: 452, width: 444, height: 108,
            text: 'Após analisar seu canal, descobrimos que ele não segue as políticas de monetização do YouTube.',
            fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 500,
            fill: '#52525B', align: 'left', lineHeight: 1.35, name: 'Descrição Aviso',
          }),
          sh('rect', {
            x: 248, y: 584, width: 444, height: 60, fill: '#FEF2F2',
            stroke: '#FECACA', strokeWidth: 2, radius: 12, name: 'Faixa Feedback',
          }),
          tx({
            x: 266, y: 600, width: 408, height: 32,
            text: 'ⓘ  Conteúdo não autêntico',
            fontFamily: 'Inter, sans-serif', fontSize: 21, fontWeight: 700,
            fill: '#B91C1C', align: 'left', name: 'Texto Feedback',
          }),
          // Seta vermelha conectando ao card de receita
          ln({
            x: 470, y: 48, width: 256, height: 70, stroke: '#EF4444', strokeWidth: 16,
            endArrow: true, rotation: 16, name: 'Seta Vermelha',
          }),
          // Card Receita estimada topo-direita
          sh('rect', {
            x: 730, y: 42, width: 404, height: 174, fill: '#1C1C1E',
            radius: 26, name: 'Card Receita YouTube Studio',
          }),
          tx({
            x: 756, y: 68, width: 350, height: 32,
            text: 'Receita estimada  🕒',
            fontFamily: 'Inter, sans-serif', fontSize: 22, fontWeight: 500,
            fill: '#D4D4D8', align: 'center', name: 'Rótulo Receita',
          }),
          tx({
            x: 748, y: 112, width: 368, height: 68,
            text: 'R$ 3.366,40',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 52, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', name: 'Valor Receita',
          }),
          // Selo Play vermelho estilo YouTube
          sh('rect', {
            x: 1094, y: 66, width: 168, height: 118, fill: '#FF0000',
            radius: 28, name: 'Botão Play Vermelho',
          }),
          sh('triangle', {
            x: 1154, y: 98, width: 52, height: 54, fill: '#FFFFFF',
            rotation: 90, name: 'Triângulo Play',
          }),
        ],
      },
    ],
  },

  // 4. FERRAMENTA DE IA VIRAL — Glow Roxo + Player de Vídeo (estilo tech BR)
  {
    slug: 'yt-ia-glow-tech',
    name: 'Ferramenta de IA (Glow Roxo)',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#9333EA',
    badge: 'new',
    pages: [
      {
        id: 'p1',
        background: '#09090B',
        elements: [
          im(`${ASSET_BASE}/tpl-ia-glow.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Estúdio Glow Roxo',
          }),
          // Ícone app roxo
          sh('rect', {
            x: 42, y: 40, width: 196, height: 196, fill: '#7C3AED',
            stroke: '#C084FC', strokeWidth: 4, radius: 42, name: 'Ícone Ferramenta',
          }),
          tx({
            x: 42, y: 74, width: 196, height: 128,
            text: 'M',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 116, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', name: 'Letra Ícone',
          }),
          // Nome da ferramenta gigante
          tx({
            x: 266, y: 54, width: 640, height: 156,
            text: 'NovaIA.ai',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 132, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', letterSpacing: -3, name: 'Nome Ferramenta',
          }),
          // Linha de brilho roxo
          sh('rect', {
            x: 244, y: 224, width: 496, height: 8, fill: '#A855F7', radius: 4,
            name: 'Brilho Roxo',
          }),
          // Frame de player de vídeo inclinado com borda neon roxa
          sh('rect', {
            x: 36, y: 288, width: 686, height: 356, fill: '#121016',
            stroke: '#A855F7', strokeWidth: 5, radius: 22, rotation: -2,
            name: 'Moldura Player Vídeo',
          }),
          tx({
            x: 92, y: 408, width: 340, height: 52,
            text: '27 AGO 1883',
            fontFamily: 'Georgia, serif', fontSize: 40, fontWeight: 400,
            fill: '#E4E4E7', align: 'left', rotation: -2, name: 'Data Cena',
          }),
          tx({
            x: 92, y: 468, width: 220, height: 36,
            text: '10 : 02',
            fontFamily: 'Georgia, serif', fontSize: 28, fontWeight: 400,
            fill: '#A1A1AA', align: 'left', rotation: -2, name: 'Hora Cena',
          }),
          // Barra de progresso do player
          sh('rect', {
            x: 56, y: 586, width: 642, height: 8, fill: '#3F3F46', radius: 4, rotation: -2,
            name: 'Barra Player Fundo',
          }),
          sh('rect', {
            x: 56, y: 586, width: 174, height: 8, fill: '#A855F7', radius: 4, rotation: -2,
            name: 'Barra Player Progresso',
          }),
          tx({
            x: 68, y: 604, width: 300, height: 28,
            text: '▶   🔊   0:00 / 1:24',
            fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 600,
            fill: '#E4E4E7', align: 'left', rotation: -2, name: 'Controles Player',
          }),
        ],
      },
    ],
  },

  // 5. ESSA IA 3D CONTINUA A SURPREENDER — Cenário 3D + Reação
  {
    slug: 'yt-ia-3d-surpreender',
    name: 'Essa IA 3D Surpreende (Cenário 3D)',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#FACC15',
    badge: 'new',
    pages: [
      {
        id: 'p1',
        background: '#09090B',
        elements: [
          im(`${ASSET_BASE}/tpl-ia-3d.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Cenário 3D + Reação',
          }),
          // Faixa escura sutil inferior para máxima leitura
          sh('rect', {
            x: 0, y: 500, width: 920, height: 220, fill: '#09090B', opacity: 0.72,
            radius: 0, name: 'Sombra de Leitura Inferior',
          }),
          // Selo destaque flutuante
          sh('rect', {
            x: 690, y: 274, width: 162, height: 64, fill: '#84CC16',
            stroke: '#09090B', strokeWidth: 5, radius: 18, rotation: -8, name: 'Selo 3D',
          }),
          tx({
            x: 690, y: 286, width: 162, height: 42,
            text: '3D IA ✦',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 32, fontWeight: 900,
            fill: '#09090B', align: 'center', rotation: -8, name: 'Texto Selo 3D',
          }),
          // Headline linha 1 branca
          tx({
            x: 34, y: 526, width: 850, height: 74,
            text: 'ESSA IA 3D CONTINUA',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 66, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', letterSpacing: 1, name: 'Título Linha 1',
          }),
          // Headline linha 2 amarela gigante
          tx({
            x: 28, y: 592, width: 880, height: 112,
            text: 'A SURPREENDER',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 102, fontWeight: 900,
            fill: '#FACC15', align: 'left', letterSpacing: 1, name: 'Título Linha 2',
          }),
        ],
      },
    ],
  },

  // 6. REVIEW TECH — Vale a Pena? (Setup Estúdio)
  {
    slug: 'yt-review-tech-setup',
    name: 'Review Tech: Vale a Pena?',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    pages: [
      {
        id: 'p1',
        background: '#09090B',
        elements: [
          im(`${ASSET_BASE}/tpl-review-tech.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Setup Tech',
          }),
          sh('rect', {
            x: 0, y: 0, width: 640, height: 720, fill: '#09090B', opacity: 0.55,
            radius: 0, name: 'Sombra Lateral Leitura',
          }),
          sh('rect', {
            x: 56, y: 66, width: 324, height: 54, fill: '#EF4444', radius: 12,
            name: 'Badge Teste',
          }),
          tx({
            x: 68, y: 78, width: 300, height: 34,
            text: 'TESTEI POR 30 DIAS',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 24, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', name: 'Texto Badge',
          }),
          tx({
            x: 52, y: 152, width: 580, height: 138,
            text: 'VALE A',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 132, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', name: 'Headline Parte 1',
          }),
          tx({
            x: 52, y: 288, width: 580, height: 146,
            text: 'PENA?',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 146, fontWeight: 900,
            fill: '#FACC15', align: 'left', name: 'Headline Parte 2',
          }),
          sh('rect', {
            x: 56, y: 486, width: 350, height: 138, fill: '#18181B',
            stroke: '#EF4444', strokeWidth: 4, radius: 20, name: 'Card Nota',
          }),
          tx({
            x: 84, y: 506, width: 294, height: 32,
            text: 'VEREDITO FINAL',
            fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 700,
            fill: '#A1A1AA', align: 'left', name: 'Rótulo Nota',
          }),
          tx({
            x: 84, y: 544, width: 294, height: 64,
            text: 'NOTA 9.4 / 10',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 48, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', name: 'Valor Nota',
          }),
        ],
      },
    ],
  },

  // 7. PODCAST / CORTE VIRAL — Estúdio Dark
  {
    slug: 'yt-podcast-corte',
    name: 'Podcast / Corte Viral',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#DC2626',
    pages: [
      {
        id: 'p1',
        background: '#09090B',
        elements: [
          im(`${ASSET_BASE}/tpl-podcast.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Estúdio Podcast',
          }),
          sh('rect', {
            x: 560, y: 0, width: 720, height: 720, fill: '#09090B', opacity: 0.62,
            radius: 0, name: 'Sombra Direita Leitura',
          }),
          sh('rect', {
            x: 616, y: 96, width: 266, height: 50, fill: '#DC2626', radius: 25,
            name: 'Badge Corte Oficial',
          }),
          tx({
            x: 626, y: 108, width: 246, height: 30,
            text: '●  CORTE OFICIAL',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 22, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', name: 'Texto Badge',
          }),
          tx({
            x: 612, y: 186, width: 620, height: 120,
            text: '“Ninguém fica',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 80, fontWeight: 900,
            fill: '#FFFFFF', align: 'left', name: 'Citação Linha 1',
          }),
          tx({
            x: 612, y: 296, width: 620, height: 120,
            text: 'rico assim...”',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 84, fontWeight: 900,
            fill: '#FACC15', align: 'left', name: 'Citação Linha 2',
          }),
          sh('rect', {
            x: 616, y: 448, width: 160, height: 8, fill: '#EF4444', radius: 4,
            name: 'Linha Vermelha',
          }),
          tx({
            x: 616, y: 484, width: 580, height: 46,
            text: 'EPISÓDIO #47 · CORTES DO PODCAST',
            fontFamily: 'Inter, sans-serif', fontSize: 26, fontWeight: 700,
            fill: '#D4D4D8', align: 'left', name: 'Subtítulo Episódio',
          }),
        ],
      },
    ],
  },

  // 8. DOCUMENTÁRIO / MISTÉRIO — Arquivo Secreto
  {
    slug: 'yt-documentario-misterio',
    name: 'Documentário / Mistério',
    category: 'YouTube 16:9',
    width: 1280,
    height: 720,
    accent: '#F59E0B',
    pages: [
      {
        id: 'p1',
        background: '#09090B',
        elements: [
          im(`${ASSET_BASE}/tpl-documentario.webp`, 1280, 720, {
            x: 0, y: 0, width: 1280, height: 720, radius: 0, name: 'Foto Mapa Antigo',
          }),
          sh('rect', {
            x: 0, y: 0, width: 1280, height: 720, fill: '#09090B', opacity: 0.42,
            radius: 0, name: 'Vinheta Cinematográfica',
          }),
          sh('rect', {
            x: 452, y: 112, width: 376, height: 52, fill: '#F59E0B', radius: 10,
            name: 'Badge Documentário',
          }),
          tx({
            x: 464, y: 123, width: 352, height: 32,
            text: 'MINI DOCUMENTÁRIO',
            fontFamily: 'Inter, Arial Black, sans-serif', fontSize: 24, fontWeight: 900,
            fill: '#09090B', align: 'center', letterSpacing: 2, name: 'Texto Badge',
          }),
          tx({
            x: 80, y: 206, width: 1120, height: 140,
            text: 'A HISTÓRIA',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 126, fontWeight: 900,
            fill: '#FFFFFF', align: 'center', letterSpacing: 3, name: 'Título Linha 1',
          }),
          tx({
            x: 80, y: 342, width: 1120, height: 150,
            text: 'PROIBIDA',
            fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 138, fontWeight: 900,
            fill: '#F59E0B', align: 'center', letterSpacing: 4, name: 'Título Linha 2',
          }),
          sh('rect', {
            x: 340, y: 526, width: 600, height: 4, fill: '#F59E0B', opacity: 0.7, radius: 2,
            name: 'Divisor Dourado',
          }),
          tx({
            x: 140, y: 556, width: 1000, height: 44,
            text: 'O QUE ESCONDERAM POR MAIS DE 100 ANOS',
            fontFamily: 'Inter, sans-serif', fontSize: 26, fontWeight: 700,
            fill: '#E4E4E7', align: 'center', letterSpacing: 3, name: 'Subtítulo',
          }),
        ],
      },
    ],
  },
]
