import { createPage } from '../types'
import { tx, sh, ln, gr, type TemplateDef } from './helpers'

/**
 * Galeria autoral Youluno Express — 8 modelos profissionais de Thumbnail YouTube 16:9 (1280×720)
 * projetados para alto CTR, leitura instantânea no mobile e espaço limpo para foto ou print.
 */
export const COLLECTION_YOULUNO: TemplateDef[] = [
  {
    slug: 'yl-antes-depois',
    name: 'Antes vs Depois (Alto CTR)',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      createPage({
        background: '#09090B',
        elements: [
          sh('rect', { x: 0, y: 0, width: 640, height: 720, fill: '#121217' }),
          sh('rect', { x: 640, y: 0, width: 640, height: 720, fill: '#0A1612' }),
          ln({ x: 640, y: 0, width: 0, height: 720, stroke: '#FFFFFF', strokeWidth: 8 }),
          // Badge ANTES
          sh('rect', { x: 60, y: 54, width: 220, height: 64, fill: '#DC2626', cornerRadius: 14 }),
          tx({ x: 60, y: 66, width: 220, height: 48, text: 'ANTES', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          // Badge DEPOIS
          sh('rect', { x: 990, y: 54, width: 230, height: 64, fill: '#16A34A', cornerRadius: 14 }),
          tx({ x: 990, y: 66, width: 230, height: 48, text: 'DEPOIS', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          // Zona visual esquerda
          sh('rect', { x: 60, y: 156, width: 510, height: 340, fill: '#1C1C24', stroke: '#3F3F46', strokeWidth: 3, cornerRadius: 24 }),
          tx({ x: 60, y: 295, width: 510, height: 64, text: 'SOLTE SUA FOTO / PRINT', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#71717A', align: 'center' }),
          // Zona visual direita
          sh('rect', { x: 710, y: 156, width: 510, height: 340, fill: '#112920', stroke: '#22C55E', strokeWidth: 4, cornerRadius: 24 }),
          tx({ x: 710, y: 295, width: 510, height: 64, text: 'RESULTADO FINAL', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#86EFAC', align: 'center' }),
          // Números de impacto
          tx({ x: 60, y: 536, width: 510, height: 120, text: '200 VIEWS', fontFamily: 'Anton', fontSize: 88, fill: '#A1A1AA', align: 'center' }),
          tx({ x: 710, y: 536, width: 510, height: 120, text: '148K VIEWS', fontFamily: 'Anton', fontSize: 88, fill: '#FACC15', align: 'center' }),
          // Seta central
          sh('ellipse', { x: 586, y: 306, width: 108, height: 108, fill: '#EF4444', stroke: '#FFFFFF', strokeWidth: 5 }),
          gr('arrow', { x: 608, y: 332, width: 64, height: 56, fill: '#FFFFFF' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-segredo-dark',
    name: 'Revelação Dark Viral',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      createPage({
        background: '#09090B',
        elements: [
          sh('ellipse', { x: 680, y: -60, width: 680, height: 680, fill: '#EF4444', opacity: 0.22 }),
          sh('rect', { x: 0, y: 0, width: 18, height: 720, fill: '#EF4444' }),
          sh('rect', { x: 66, y: 74, width: 320, height: 56, fill: '#EF4444', cornerRadius: 10 }),
          tx({ x: 66, y: 85, width: 320, height: 40, text: 'NINGUÉM TE CONTA', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 64, y: 158, width: 660, height: 150, text: 'NÃO FAÇA', fontFamily: 'Anton', fontSize: 132, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 64, y: 305, width: 660, height: 150, text: 'ISSO!', fontFamily: 'Anton', fontSize: 146, fill: '#FACC15', align: 'left' }),
          tx({ x: 68, y: 486, width: 600, height: 90, text: 'O detalhe invisível que derruba\nsuas visualizações no YouTube', fontFamily: 'Inter', bold: true, fontSize: 30, lineHeight: 1.35, fill: '#D4D4D8', align: 'left' }),
          // Área para recorte do criador
          sh('rect', { x: 760, y: 70, width: 456, height: 580, fill: '#14141A', stroke: '#EF4444', strokeWidth: 4, cornerRadius: 28 }),
          tx({ x: 760, y: 330, width: 456, height: 70, text: 'SUA FOTO\nAQUI', fontFamily: 'Bebas Neue', fontSize: 42, letterSpacing: 3, fill: '#71717A', align: 'center' }),
          gr('arrow', { x: 600, y: 340, width: 140, height: 96, fill: '#EF4444' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-alerta-vermelho',
    name: 'Alerta Vermelho / Erro Fatal',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#DC2626',
    badge: 'premium',
    pages: [
      createPage({
        background: '#110607',
        elements: [
          sh('rect', { x: 0, y: 0, width: 1280, height: 84, fill: '#DC2626' }),
          tx({ x: 40, y: 16, width: 1200, height: 56, text: 'PARE TUDO ANTES DE POSTAR SEU PRÓXIMO VÍDEO', fontFamily: 'Bebas Neue', fontSize: 48, letterSpacing: 4, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 64, y: 148, width: 680, height: 140, text: 'O ERRO #1', fontFamily: 'Anton', fontSize: 128, fill: '#FACC15', align: 'left' }),
          tx({ x: 64, y: 292, width: 680, height: 130, text: 'QUE MATA', fontFamily: 'Anton', fontSize: 118, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 64, y: 424, width: 680, height: 130, text: 'SEU CANAL', fontFamily: 'Anton', fontSize: 118, fill: '#EF4444', align: 'left' }),
          sh('rect', { x: 64, y: 586, width: 390, height: 66, fill: '#FACC15', cornerRadius: 14 }),
          tx({ x: 64, y: 600, width: 390, height: 44, text: 'CORRIJA EM 2 MINUTOS', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 2, fill: '#09090B', align: 'center' }),
          sh('rect', { x: 770, y: 132, width: 446, height: 520, fill: '#1C0D0F', stroke: '#EF4444', strokeWidth: 4, cornerRadius: 24 }),
          tx({ x: 770, y: 360, width: 446, height: 70, text: 'FOTO / REAÇÃO', fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: 3, fill: '#FCA5A5', align: 'center' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-review-veredito',
    name: 'Review / Vale a Pena?',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      createPage({
        background: '#0C0D12',
        elements: [
          sh('ellipse', { x: -100, y: 100, width: 620, height: 620, fill: '#EF4444', opacity: 0.14 }),
          // Card de produto à esquerda
          sh('rect', { x: 60, y: 76, width: 520, height: 568, fill: '#16171F', stroke: '#27272A', strokeWidth: 3, cornerRadius: 28 }),
          tx({ x: 60, y: 332, width: 520, height: 70, text: 'IMAGEM DO PRODUTO', fontFamily: 'Inter', bold: true, fontSize: 26, letterSpacing: 2, fill: '#71717A', align: 'center' }),
          // Selo de tempo de uso
          sh('rect', { x: 636, y: 84, width: 340, height: 54, fill: '#27272A', cornerRadius: 999 }),
          tx({ x: 636, y: 95, width: 340, height: 36, text: 'TESTEI POR 30 DIAS', fontFamily: 'Inter', bold: true, fontSize: 22, letterSpacing: 2, fill: '#F4F4F5', align: 'center' }),
          tx({ x: 632, y: 170, width: 600, height: 145, text: 'VALE A', fontFamily: 'Anton', fontSize: 132, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 632, y: 310, width: 600, height: 145, text: 'PENA?', fontFamily: 'Anton', fontSize: 138, fill: '#EF4444', align: 'left' }),
          // Selo de nota
          sh('rect', { x: 636, y: 506, width: 290, height: 112, fill: '#18181B', stroke: '#FACC15', strokeWidth: 4, cornerRadius: 20 }),
          tx({ x: 636, y: 522, width: 290, height: 82, text: '9.4 / 10', fontFamily: 'Anton', fontSize: 66, fill: '#FACC15', align: 'center' }),
          tx({ x: 956, y: 528, width: 280, height: 80, text: 'A verdade sem\npatrocínio', fontFamily: 'Inter', bold: true, fontSize: 28, lineHeight: 1.3, fill: '#A1A1AA', align: 'left' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-tutorial-direto',
    name: 'Tutorial Direto ao Ponto',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#F97316',
    badge: 'new',
    pages: [
      createPage({
        background: '#0A0B0F',
        elements: [
          sh('rect', { x: 64, y: 74, width: 270, height: 56, fill: '#EF4444', cornerRadius: 12 }),
          tx({ x: 64, y: 86, width: 270, height: 38, text: 'PASSO A PASSO', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 62, y: 162, width: 580, height: 130, text: 'DO ZERO', fontFamily: 'Anton', fontSize: 124, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 62, y: 296, width: 580, height: 130, text: 'AO PRO', fontFamily: 'Anton', fontSize: 124, fill: '#EF4444', align: 'left' }),
          sh('rect', { x: 64, y: 468, width: 460, height: 76, fill: '#18181B', stroke: '#3F3F46', strokeWidth: 2, cornerRadius: 16 }),
          tx({ x: 86, y: 486, width: 420, height: 44, text: 'ATUALIZADO • EM 10 MINUTOS', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 1, fill: '#FACC15', align: 'left' }),
          tx({ x: 66, y: 578, width: 520, height: 70, text: 'Método simples mesmo para iniciantes', fontFamily: 'Inter', bold: true, fontSize: 26, fill: '#A1A1AA', align: 'left' }),
          // Moldura de tela / app
          sh('rect', { x: 640, y: 74, width: 580, height: 572, fill: '#14141B', stroke: '#EF4444', strokeWidth: 4, cornerRadius: 24 }),
          sh('rect', { x: 640, y: 74, width: 580, height: 48, fill: '#1F1F28', cornerRadius: 24 }),
          sh('ellipse', { x: 666, y: 90, width: 16, height: 16, fill: '#EF4444' }),
          sh('ellipse', { x: 692, y: 90, width: 16, height: 16, fill: '#FACC15' }),
          sh('ellipse', { x: 718, y: 90, width: 16, height: 16, fill: '#22C55E' }),
          tx({ x: 640, y: 344, width: 580, height: 70, text: 'PRINT DA TELA / RESULTADO', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#71717A', align: 'center' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-top-ranking',
    name: 'Top 5 / Ranking Viral',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#FACC15',
    badge: 'new',
    pages: [
      createPage({
        background: '#09090B',
        elements: [
          sh('rect', { x: 0, y: 0, width: 470, height: 720, fill: '#141419' }),
          sh('rect', { x: 470, y: 0, width: 8, height: 720, fill: '#FACC15' }),
          tx({ x: 44, y: 72, width: 390, height: 190, text: 'TOP 5', fontFamily: 'Anton', fontSize: 168, fill: '#FACC15', align: 'left' }),
          tx({ x: 48, y: 274, width: 390, height: 110, text: 'MELHORES', fontFamily: 'Bebas Neue', fontSize: 82, letterSpacing: 2, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 48, y: 366, width: 390, height: 110, text: 'FERRAMENTAS', fontFamily: 'Bebas Neue', fontSize: 72, letterSpacing: 2, fill: '#EF4444', align: 'left' }),
          sh('rect', { x: 48, y: 520, width: 360, height: 74, fill: '#EF4444', cornerRadius: 14 }),
          tx({ x: 48, y: 536, width: 360, height: 48, text: '100% GRATUITAS', fontFamily: 'Bebas Neue', fontSize: 42, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          // Card destaque #1
          sh('rect', { x: 540, y: 74, width: 676, height: 572, fill: '#121217', stroke: '#27272A', strokeWidth: 3, cornerRadius: 28 }),
          sh('rect', { x: 576, y: 110, width: 118, height: 64, fill: '#FACC15', cornerRadius: 14 }),
          tx({ x: 576, y: 118, width: 118, height: 52, text: '#1', fontFamily: 'Anton', fontSize: 48, fill: '#09090B', align: 'center' }),
          tx({ x: 540, y: 344, width: 676, height: 70, text: 'DESTAQUE PRINCIPAL AQUI', fontFamily: 'Inter', bold: true, fontSize: 26, letterSpacing: 2, fill: '#71717A', align: 'center' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-podcast-corte',
    name: 'Podcast / Corte Viral',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      createPage({
        background: '#0A0A0D',
        elements: [
          sh('ellipse', { x: 740, y: 60, width: 520, height: 520, fill: '#EF4444', opacity: 0.16 }),
          sh('rect', { x: 64, y: 74, width: 190, height: 48, fill: '#DC2626', cornerRadius: 999 }),
          tx({ x: 64, y: 84, width: 190, height: 32, text: '● CORTE VIRAL', fontFamily: 'Inter', bold: true, fontSize: 19, letterSpacing: 1.5, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 64, y: 168, width: 10, height: 360, fill: '#EF4444', cornerRadius: 6 }),
          tx({ x: 100, y: 160, width: 620, height: 140, text: '“ISSO MUDOU', fontFamily: 'Anton', fontSize: 96, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 100, y: 280, width: 620, height: 140, text: 'O MEU JOGO', fontFamily: 'Anton', fontSize: 96, fill: '#FACC15', align: 'left' }),
          tx({ x: 100, y: 400, width: 620, height: 140, text: 'PRA SEMPRE”', fontFamily: 'Anton', fontSize: 96, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 100, y: 582, width: 580, height: 50, text: 'NOME DO CONVIDADO  •  EP. 42', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#A1A1AA', align: 'left' }),
          sh('ellipse', { x: 764, y: 104, width: 452, height: 452, fill: '#18181F', stroke: '#EF4444', strokeWidth: 5 }),
          tx({ x: 764, y: 306, width: 452, height: 70, text: 'FOTO DO CONVIDADO', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 2, fill: '#71717A', align: 'center' }),
        ],
      }),
    ],
  },
  {
    slug: 'yl-documentario-story',
    name: 'Documentário / Storytelling',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#F59E0B',
    badge: 'premium',
    pages: [
      createPage({
        background: '#070709',
        elements: [
          sh('rect', { x: 0, y: 0, width: 1280, height: 54, fill: '#000000' }),
          sh('rect', { x: 0, y: 666, width: 1280, height: 54, fill: '#000000' }),
          sh('ellipse', { x: 340, y: 120, width: 600, height: 480, fill: '#F59E0B', opacity: 0.14 }),
          tx({ x: 80, y: 106, width: 1120, height: 44, text: 'INVESTIGAÇÃO ESPECIAL  •  A HISTÓRIA REAL', fontFamily: 'DM Mono', bold: true, fontSize: 24, letterSpacing: 5, fill: '#F59E0B', align: 'center' }),
          tx({ x: 80, y: 196, width: 1120, height: 170, text: 'A VERDADE', fontFamily: 'Anton', fontSize: 158, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 80, y: 364, width: 1120, height: 170, text: 'OCULTA', fontFamily: 'Anton', fontSize: 158, fill: '#EF4444', align: 'center' }),
          ln({ x: 490, y: 564, width: 300, height: 0, stroke: '#F59E0B', strokeWidth: 4 }),
          tx({ x: 140, y: 586, width: 1000, height: 48, text: 'O que aconteceu nos bastidores e ninguém explicou', fontFamily: 'Inter', bold: true, fontSize: 26, fill: '#D4D4D8', align: 'center' }),
        ],
      }),
    ],
  },
]
