import { tx, sh, ln, st, gr, type TemplateDef } from './helpers'

/**
 * Galeria autoral Youluno Express — 16 modelos profissionais de Thumbnail YouTube 16:9 (1280×720)
 * projetados para alto CTR, leitura instantânea no mobile e 100% editáveis em camadas.
 */
export const COLLECTION_YOULUNO: TemplateDef[] = [
  // 1. Antes vs Depois (Alto CTR)
  {
    slug: 'yl-antes-depois',
    name: 'Antes vs Depois (Alto CTR)',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'solid', color: '#09090B' },
        elements: [
          sh('rect', { x: 0, y: 0, width: 640, height: 720, fill: '#14141B' }),
          sh('rect', { x: 640, y: 0, width: 640, height: 720, fill: '#081C15' }),
          sh('ellipse', { x: 760, y: -80, width: 520, height: 520, fill: '#22C55E', opacity: 0.18 }),
          ln({ x: 640, y: 0, width: 0, height: 720, stroke: '#FFFFFF', strokeWidth: 8 }),
          sh('rect', { x: 56, y: 46, width: 220, height: 64, fill: '#DC2626', cornerRadius: 14 }),
          tx({ x: 56, y: 58, width: 220, height: 48, text: 'ANTES', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 996, y: 46, width: 228, height: 64, fill: '#16A34A', cornerRadius: 14 }),
          tx({ x: 996, y: 58, width: 228, height: 48, text: 'DEPOIS', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 56, y: 146, width: 516, height: 350, fill: '#1D1D26', stroke: '#3F3F46', strokeWidth: 3, cornerRadius: 24 }),
          tx({ x: 56, y: 292, width: 516, height: 64, text: 'SOLTE SUA FOTO / PRINT', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#71717A', align: 'center' }),
          sh('rect', { x: 708, y: 146, width: 516, height: 350, fill: '#102C22', stroke: '#22C55E', strokeWidth: 4, cornerRadius: 24 }),
          tx({ x: 708, y: 292, width: 516, height: 64, text: 'RESULTADO FINAL', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#86EFAC', align: 'center' }),
          tx({ x: 56, y: 534, width: 516, height: 120, text: '200 VIEWS', fontFamily: 'Anton', fontSize: 88, fill: '#A1A1AA', align: 'center' }),
          tx({ x: 708, y: 534, width: 516, height: 120, text: '148K VIEWS', fontFamily: 'Anton', fontSize: 88, fill: '#FACC15', align: 'center' }),
          sh('ellipse', { x: 586, y: 306, width: 108, height: 108, fill: '#EF4444', stroke: '#FFFFFF', strokeWidth: 5 }),
          gr('arrow', { x: 608, y: 332, width: 64, height: 56, fill: '#FFFFFF' }),
        ],
      },
    ],
  },

  // 2. Revelação Dark Viral
  {
    slug: 'yl-segredo-dark',
    name: 'Revelação Dark Viral',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#09090B', to: '#1C090C', angle: 135 },
        elements: [
          sh('ellipse', { x: 660, y: -80, width: 680, height: 680, fill: '#EF4444', opacity: 0.24 }),
          sh('rect', { x: 0, y: 0, width: 18, height: 720, fill: '#EF4444' }),
          sh('rect', { x: 64, y: 72, width: 330, height: 56, fill: '#EF4444', cornerRadius: 10 }),
          tx({ x: 64, y: 83, width: 330, height: 40, text: 'NINGUÉM TE CONTA', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 3, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 62, y: 154, width: 660, height: 150, text: 'NÃO FAÇA', fontFamily: 'Anton', fontSize: 132, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 62, y: 302, width: 660, height: 150, text: 'ISSO!', fontFamily: 'Anton', fontSize: 150, fill: '#FACC15', align: 'left' }),
          tx({ x: 66, y: 486, width: 610, height: 96, text: 'O detalhe invisível que derruba\nsuas visualizações no YouTube', fontFamily: 'Inter', bold: true, fontSize: 30, lineHeight: 1.35, fill: '#D4D4D8', align: 'left' }),
          sh('rect', { x: 760, y: 68, width: 456, height: 584, fill: '#14141A', stroke: '#EF4444', strokeWidth: 4, cornerRadius: 28 }),
          tx({ x: 760, y: 320, width: 456, height: 80, text: 'SUA FOTO\nAQUI', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 3, fill: '#71717A', align: 'center' }),
          gr('arrow', { x: 590, y: 342, width: 148, height: 96, fill: '#EF4444' }),
        ],
      },
    ],
  },

  // 3. Alerta Vermelho / Erro Fatal
  {
    slug: 'yl-alerta-vermelho',
    name: 'Alerta Vermelho / Erro Fatal',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#DC2626',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#160608', to: '#09090B', angle: 160 },
        elements: [
          sh('rect', { x: 0, y: 0, width: 1280, height: 86, fill: '#DC2626' }),
          tx({ x: 40, y: 18, width: 1200, height: 56, text: 'PARE TUDO ANTES DE POSTAR SEU PRÓXIMO VÍDEO', fontFamily: 'Bebas Neue', fontSize: 48, letterSpacing: 4, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 64, y: 146, width: 680, height: 140, text: 'O ERRO #1', fontFamily: 'Anton', fontSize: 128, fill: '#FACC15', align: 'left' }),
          tx({ x: 64, y: 288, width: 680, height: 130, text: 'QUE MATA', fontFamily: 'Anton', fontSize: 118, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 64, y: 420, width: 680, height: 130, text: 'SEU CANAL', fontFamily: 'Anton', fontSize: 118, fill: '#EF4444', align: 'left' }),
          sh('rect', { x: 64, y: 582, width: 400, height: 68, fill: '#FACC15', cornerRadius: 14 }),
          tx({ x: 64, y: 597, width: 400, height: 44, text: 'CORRIJA EM 2 MINUTOS', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 2, fill: '#09090B', align: 'center' }),
          sh('rect', { x: 770, y: 130, width: 446, height: 520, fill: '#1C0D0F', stroke: '#EF4444', strokeWidth: 4, cornerRadius: 24 }),
          st('⚠️', { x: 925, y: 210, width: 140, height: 140, fontSize: 110 }),
          tx({ x: 770, y: 390, width: 446, height: 70, text: 'FOTO / REAÇÃO', fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: 3, fill: '#FCA5A5', align: 'center' }),
        ],
      },
    ],
  },

  // 4. Review / Vale a Pena?
  {
    slug: 'yl-review-veredito',
    name: 'Review / Vale a Pena?',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#0B0D14', to: '#151926', angle: 120 },
        elements: [
          sh('ellipse', { x: -100, y: 100, width: 620, height: 620, fill: '#EF4444', opacity: 0.16 }),
          sh('rect', { x: 56, y: 74, width: 520, height: 572, fill: '#16171F', stroke: '#3F3F46', strokeWidth: 3, cornerRadius: 28 }),
          tx({ x: 56, y: 330, width: 520, height: 70, text: 'IMAGEM DO PRODUTO', fontFamily: 'Inter', bold: true, fontSize: 26, letterSpacing: 2, fill: '#71717A', align: 'center' }),
          sh('rect', { x: 636, y: 80, width: 344, height: 54, fill: '#27272A', cornerRadius: 999 }),
          tx({ x: 636, y: 92, width: 344, height: 36, text: 'TESTEI POR 30 DIAS', fontFamily: 'Inter', bold: true, fontSize: 22, letterSpacing: 2, fill: '#F4F4F5', align: 'center' }),
          tx({ x: 632, y: 164, width: 600, height: 145, text: 'VALE A', fontFamily: 'Anton', fontSize: 132, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 632, y: 304, width: 600, height: 145, text: 'PENA?', fontFamily: 'Anton', fontSize: 140, fill: '#EF4444', align: 'left' }),
          sh('rect', { x: 636, y: 496, width: 300, height: 118, fill: '#18181B', stroke: '#FACC15', strokeWidth: 4, cornerRadius: 20 }),
          tx({ x: 636, y: 508, width: 300, height: 32, text: 'NOTA FINAL', fontFamily: 'Inter', bold: true, fontSize: 18, letterSpacing: 3, fill: '#A1A1AA', align: 'center' }),
          tx({ x: 636, y: 538, width: 300, height: 68, text: '9.4 / 10', fontFamily: 'Anton', fontSize: 60, fill: '#FACC15', align: 'center' }),
        ],
      },
    ],
  },

  // 5. Tutorial Passo a Passo
  {
    slug: 'yl-tutorial-direto',
    name: 'Tutorial Passo a Passo',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#22C55E',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#09090B', to: '#0B1A16', angle: 135 },
        elements: [
          sh('rect', { x: 56, y: 56, width: 310, height: 54, fill: '#22C55E', cornerRadius: 10 }),
          tx({ x: 56, y: 67, width: 310, height: 38, text: 'PASSO A PASSO 2026', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 2, fill: '#052E16', align: 'center' }),
          tx({ x: 56, y: 138, width: 660, height: 135, text: 'DO ZERO', fontFamily: 'Anton', fontSize: 126, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 56, y: 274, width: 660, height: 135, text: 'AO PRO', fontFamily: 'Anton', fontSize: 132, fill: '#4ADE80', align: 'left' }),
          sh('rect', { x: 56, y: 452, width: 174, height: 68, fill: '#18181B', stroke: '#22C55E', strokeWidth: 3, cornerRadius: 14 }),
          tx({ x: 56, y: 468, width: 174, height: 40, text: '1. SETUP', fontFamily: 'Bebas Neue', fontSize: 32, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 248, y: 452, width: 184, height: 68, fill: '#18181B', stroke: '#22C55E', strokeWidth: 3, cornerRadius: 14 }),
          tx({ x: 248, y: 468, width: 184, height: 40, text: '2. MÉTODO', fontFamily: 'Bebas Neue', fontSize: 32, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 450, y: 452, width: 196, height: 68, fill: '#22C55E', cornerRadius: 14 }),
          tx({ x: 450, y: 468, width: 196, height: 40, text: '3. ESCALA', fontFamily: 'Bebas Neue', fontSize: 32, fill: '#052E16', align: 'center' }),
          tx({ x: 58, y: 560, width: 590, height: 70, text: 'Método simples · 100% gratuito · Sem enrolação', fontFamily: 'Inter', bold: true, fontSize: 24, fill: '#A1A1AA', align: 'left' }),
          sh('rect', { x: 740, y: 60, width: 484, height: 600, fill: '#121C18', stroke: '#22C55E', strokeWidth: 3, cornerRadius: 28 }),
          tx({ x: 740, y: 330, width: 484, height: 70, text: 'PRINT / SUA FOTO', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 2, fill: '#86EFAC', align: 'center' }),
        ],
      },
    ],
  },

  // 6. Top 5 / Ranking Viral
  {
    slug: 'yl-top5-ranking',
    name: 'Top 5 / Ranking Viral',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#FACC15',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#09090B', to: '#1D1708', angle: 145 },
        elements: [
          sh('ellipse', { x: 720, y: 40, width: 520, height: 520, fill: '#FACC15', opacity: 0.16 }),
          sh('rect', { x: 56, y: 56, width: 220, height: 62, fill: '#FACC15', cornerRadius: 12 }),
          tx({ x: 56, y: 67, width: 220, height: 44, text: 'RANKING 2026', fontFamily: 'Bebas Neue', fontSize: 36, letterSpacing: 2, fill: '#09090B', align: 'center' }),
          tx({ x: 56, y: 142, width: 650, height: 150, text: 'TOP 5', fontFamily: 'Anton', fontSize: 152, fill: '#FACC15', align: 'left' }),
          tx({ x: 56, y: 300, width: 650, height: 128, text: 'MELHORES', fontFamily: 'Anton', fontSize: 112, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 56, y: 422, width: 650, height: 120, text: 'DO ANO!', fontFamily: 'Anton', fontSize: 112, fill: '#EF4444', align: 'left' }),
          tx({ x: 60, y: 572, width: 620, height: 60, text: 'O #1 vai te surpreender (testado na prática)', fontFamily: 'Inter', bold: true, fontSize: 26, fill: '#D4D4D8', align: 'left' }),
          sh('rect', { x: 748, y: 92, width: 472, height: 152, fill: '#221C0C', stroke: '#FACC15', strokeWidth: 4, cornerRadius: 20 }),
          tx({ x: 780, y: 128, width: 120, height: 84, text: '#1', fontFamily: 'Anton', fontSize: 72, fill: '#FACC15', align: 'left' }),
          tx({ x: 900, y: 144, width: 290, height: 50, text: 'O CAMPEÃO', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 2, fill: '#FFFFFF', align: 'left' }),
          sh('rect', { x: 748, y: 274, width: 472, height: 140, fill: '#14141A', stroke: '#3F3F46', strokeWidth: 2, cornerRadius: 20 }),
          tx({ x: 780, y: 306, width: 120, height: 80, text: '#2', fontFamily: 'Anton', fontSize: 64, fill: '#E4E4E7', align: 'left' }),
          tx({ x: 900, y: 322, width: 290, height: 48, text: 'SEGUNDO LUGAR', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 2, fill: '#A1A1AA', align: 'left' }),
          sh('rect', { x: 748, y: 444, width: 472, height: 140, fill: '#14141A', stroke: '#3F3F46', strokeWidth: 2, cornerRadius: 20 }),
          tx({ x: 780, y: 476, width: 120, height: 80, text: '#3', fontFamily: 'Anton', fontSize: 64, fill: '#FB923C', align: 'left' }),
          tx({ x: 900, y: 492, width: 290, height: 48, text: 'CUSTO-BENEFÍCIO', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 2, fill: '#A1A1AA', align: 'left' }),
        ],
      },
    ],
  },

  // 7. Podcast / Corte Viral
  {
    slug: 'yl-podcast-corte',
    name: 'Podcast / Corte Viral',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#0B0B0F', to: '#180B0D', angle: 125 },
        elements: [
          sh('ellipse', { x: 64, y: 112, width: 480, height: 480, fill: '#18181F', stroke: '#EF4444', strokeWidth: 10 }),
          tx({ x: 64, y: 318, width: 480, height: 76, text: 'CONVIDADO\nAQUI', fontFamily: 'Bebas Neue', fontSize: 42, letterSpacing: 3, fill: '#71717A', align: 'center' }),
          sh('rect', { x: 604, y: 74, width: 280, height: 52, fill: '#EF4444', cornerRadius: 999 }),
          tx({ x: 604, y: 84, width: 280, height: 36, text: '● CORTE OFICIAL', fontFamily: 'Inter', bold: true, fontSize: 22, letterSpacing: 2, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 600, y: 152, width: 630, height: 340, text: '“Ninguém\nfica rico\nassim...”', fontFamily: 'Montserrat', bold: true, fontSize: 82, lineHeight: 1.12, fill: '#FFFFFF', align: 'left' }),
          sh('rect', { x: 604, y: 520, width: 120, height: 8, fill: '#FACC15', cornerRadius: 4 }),
          tx({ x: 604, y: 552, width: 600, height: 52, text: 'EPISÓDIO #47 · NOME DO PODCAST', fontFamily: 'Inter', bold: true, fontSize: 24, letterSpacing: 2, fill: '#A1A1AA', align: 'left' }),
        ],
      },
    ],
  },

  // 8. Documentário / Storytelling
  {
    slug: 'yl-documentario',
    name: 'Documentário / Storytelling',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EAB308',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#070709', to: '#17130C', angle: 180 },
        elements: [
          sh('rect', { x: 0, y: 0, width: 1280, height: 52, fill: '#000000' }),
          sh('rect', { x: 0, y: 668, width: 1280, height: 52, fill: '#000000' }),
          sh('rect', { x: 64, y: 92, width: 1152, height: 536, fill: '#121116', stroke: '#3F3F46', strokeWidth: 2, cornerRadius: 16 }),
          sh('ellipse', { x: 340, y: 120, width: 600, height: 420, fill: '#EAB308', opacity: 0.14 }),
          tx({ x: 100, y: 154, width: 1080, height: 42, text: 'MINI DOCUMENTÁRIO ORIGINAL', fontFamily: 'Inter', bold: true, fontSize: 22, letterSpacing: 8, fill: '#EAB308', align: 'center' }),
          tx({ x: 80, y: 236, width: 1120, height: 160, text: 'A HISTÓRIA REAL', fontFamily: 'Playfair Display', bold: true, fontSize: 104, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 140, y: 400, width: 1000, height: 80, text: 'Como tudo começou nos bastidores e mudou o jogo para sempre', fontFamily: 'Inter', fontSize: 28, fill: '#D4D4D8', align: 'center' }),
          sh('rect', { x: 520, y: 518, width: 240, height: 54, fill: '#EAB308', cornerRadius: 999 }),
          tx({ x: 520, y: 529, width: 240, height: 34, text: 'ASSISTA AGORA', fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 3, fill: '#09090B', align: 'center' }),
        ],
      },
    ],
  },

  // 9. Finanças / Renda & Lucro
  {
    slug: 'yl-financas-dinheiro',
    name: 'Finanças / Renda & Lucro',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#22C55E',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#07140E', to: '#09090B', angle: 135 },
        elements: [
          sh('ellipse', { x: -80, y: -80, width: 580, height: 580, fill: '#22C55E', opacity: 0.22 }),
          sh('rect', { x: 56, y: 56, width: 310, height: 54, fill: '#16A34A', cornerRadius: 12 }),
          tx({ x: 56, y: 67, width: 310, height: 38, text: 'COMPROVADO NA PRÁTICA', fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 2, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 54, y: 138, width: 720, height: 155, text: 'R$ 10.000', fontFamily: 'Anton', fontSize: 142, fill: '#4ADE80', align: 'left' }),
          tx({ x: 56, y: 292, width: 720, height: 130, text: 'POR MÊS', fontFamily: 'Anton', fontSize: 120, fill: '#FFFFFF', align: 'left' }),
          sh('rect', { x: 56, y: 458, width: 540, height: 74, fill: '#11291D', stroke: '#22C55E', strokeWidth: 3, cornerRadius: 16 }),
          tx({ x: 76, y: 477, width: 500, height: 42, text: '📈  +340% EM 90 DIAS · COMEÇANDO DO ZERO', fontFamily: 'Inter', bold: true, fontSize: 22, fill: '#BBF7D0', align: 'left' }),
          sh('rect', { x: 778, y: 66, width: 446, height: 588, fill: '#0F1C15', stroke: '#22C55E', strokeWidth: 4, cornerRadius: 28 }),
          tx({ x: 778, y: 326, width: 446, height: 78, text: 'SUA FOTO /\nPRINT EXTRATO', fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: 2, fill: '#86EFAC', align: 'center' }),
          gr('arrow', { x: 590, y: 320, width: 150, height: 96, fill: '#4ADE80' }),
        ],
      },
    ],
  },

  // 10. Gaming / Gameplay Épica
  {
    slug: 'yl-gaming-rank',
    name: 'Gaming / Gameplay Épica',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#3B82F6',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#0B1026', to: '#1F0A12', angle: 120 },
        elements: [
          sh('rect', { x: 640, y: 0, width: 640, height: 720, fill: '#1D4ED8', opacity: 0.45 }),
          sh('ellipse', { x: 700, y: 120, width: 520, height: 520, fill: '#EF4444', opacity: 0.25 }),
          sh('rect', { x: 52, y: 54, width: 250, height: 56, fill: '#EF4444', cornerRadius: 12 }),
          tx({ x: 52, y: 65, width: 250, height: 40, text: 'GAMEPLAY ÉPICA', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 2, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 52, y: 138, width: 650, height: 140, text: 'PEGUEI', fontFamily: 'Anton', fontSize: 134, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 52, y: 274, width: 650, height: 145, text: 'RANK #1', fontFamily: 'Anton', fontSize: 144, fill: '#FACC15', align: 'left' }),
          sh('rect', { x: 52, y: 454, width: 410, height: 68, fill: '#2563EB', cornerRadius: 14 }),
          tx({ x: 52, y: 468, width: 410, height: 44, text: 'SEM MORRER UMA VEZ!', fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: 2, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 724, y: 74, width: 500, height: 572, fill: '#11162B', stroke: '#FACC15', strokeWidth: 5, cornerRadius: 28 }),
          st('🔥', { x: 910, y: 165, width: 140, height: 140, fontSize: 112 }),
          tx({ x: 724, y: 356, width: 500, height: 80, text: 'PRINT DO JOGO\n+ FACECAM', fontFamily: 'Bebas Neue', fontSize: 42, letterSpacing: 2, fill: '#E2E8F0', align: 'center' }),
        ],
      },
    ],
  },

  // 11. Comparativo X vs Y
  {
    slug: 'yl-comparativo-vs',
    name: 'Comparativo X vs Y',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'solid', color: '#09090B' },
        elements: [
          sh('rect', { x: 0, y: 0, width: 640, height: 720, fill: '#1A0B0E' }),
          sh('rect', { x: 640, y: 0, width: 640, height: 720, fill: '#0A1324' }),
          ln({ x: 640, y: 0, width: 0, height: 720, stroke: '#FFFFFF', strokeWidth: 8 }),
          sh('rect', { x: 54, y: 110, width: 516, height: 410, fill: '#221014', stroke: '#EF4444', strokeWidth: 4, cornerRadius: 26 }),
          tx({ x: 54, y: 284, width: 516, height: 68, text: 'OPÇÃO A', fontFamily: 'Anton', fontSize: 58, fill: '#FCA5A5', align: 'center' }),
          sh('rect', { x: 710, y: 110, width: 516, height: 410, fill: '#101B33', stroke: '#3B82F6', strokeWidth: 4, cornerRadius: 26 }),
          tx({ x: 710, y: 284, width: 516, height: 68, text: 'OPÇÃO B', fontFamily: 'Anton', fontSize: 58, fill: '#93C5FD', align: 'center' }),
          sh('ellipse', { x: 562, y: 244, width: 156, height: 156, fill: '#FACC15', stroke: '#09090B', strokeWidth: 10 }),
          tx({ x: 562, y: 278, width: 156, height: 96, text: 'VS', fontFamily: 'Anton', fontSize: 82, fill: '#09090B', align: 'center' }),
          sh('rect', { x: 260, y: 560, width: 760, height: 96, fill: '#09090B', stroke: '#FFFFFF', strokeWidth: 3, cornerRadius: 20 }),
          tx({ x: 260, y: 576, width: 760, height: 68, text: 'QUAL COMPRAR EM 2026?', fontFamily: 'Anton', fontSize: 58, fill: '#FFFFFF', align: 'center' }),
        ],
      },
    ],
  },

  // 12. React / Reação Extrema
  {
    slug: 'yl-react-choque',
    name: 'React / Reação Extrema',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#FACC15',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#1C090C', to: '#09090B', angle: 135 },
        elements: [
          sh('ellipse', { x: -120, y: -120, width: 700, height: 700, fill: '#EF4444', opacity: 0.28 }),
          sh('rect', { x: 56, y: 64, width: 500, height: 592, fill: '#16161D', stroke: '#FACC15', strokeWidth: 5, cornerRadius: 28 }),
          st('🤯', { x: 236, y: 170, width: 140, height: 140, fontSize: 118 }),
          tx({ x: 56, y: 356, width: 500, height: 84, text: 'SUA REAÇÃO\nAQUI', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 2, fill: '#FDE047', align: 'center' }),
          sh('rect', { x: 616, y: 84, width: 290, height: 54, fill: '#EF4444', cornerRadius: 10 }),
          tx({ x: 616, y: 95, width: 290, height: 38, text: 'EU NÃO ACREDITEI', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 2, fill: '#FFFFFF', align: 'center' }),
          tx({ x: 612, y: 162, width: 620, height: 148, text: 'ISSO É', fontFamily: 'Anton', fontSize: 138, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 612, y: 306, width: 620, height: 152, text: 'REAL?!', fontFamily: 'Anton', fontSize: 152, fill: '#FACC15', align: 'left' }),
          sh('rect', { x: 616, y: 500, width: 590, height: 120, fill: '#14141A', stroke: '#EF4444', strokeWidth: 3, cornerRadius: 20 }),
          tx({ x: 636, y: 534, width: 550, height: 56, text: 'COLOQUE O PRINT DO MOMENTO AQUI', fontFamily: 'Inter', bold: true, fontSize: 24, fill: '#FCA5A5', align: 'center' }),
        ],
      },
    ],
  },

  // 13. IA & Tech / Futuro
  {
    slug: 'yl-ia-ferramentas',
    name: 'IA & Tech / Ferramenta Grátis',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#06B6D4',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#070B14', to: '#12081A', angle: 135 },
        elements: [
          sh('ellipse', { x: 740, y: -100, width: 620, height: 620, fill: '#06B6D4', opacity: 0.2 }),
          sh('rect', { x: 56, y: 58, width: 280, height: 54, fill: '#06B6D4', cornerRadius: 999 }),
          tx({ x: 56, y: 69, width: 280, height: 36, text: 'NOVA IA · 100% GRÁTIS', fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 2, fill: '#042F2E', align: 'center' }),
          tx({ x: 54, y: 142, width: 690, height: 140, text: 'ESSA IA', fontFamily: 'Anton', fontSize: 136, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 54, y: 282, width: 690, height: 145, text: 'FAZ TUDO', fontFamily: 'Anton', fontSize: 138, fill: '#22D3EE', align: 'left' }),
          tx({ x: 54, y: 422, width: 690, height: 118, text: 'SOZINHA!', fontFamily: 'Anton', fontSize: 118, fill: '#FACC15', align: 'left' }),
          tx({ x: 58, y: 572, width: 650, height: 54, text: 'Testei na prática em menos de 3 minutos', fontFamily: 'Inter', bold: true, fontSize: 26, fill: '#CBD5E1', align: 'left' }),
          sh('rect', { x: 766, y: 74, width: 458, height: 572, fill: '#0F172A', stroke: '#22D3EE', strokeWidth: 4, cornerRadius: 28 }),
          tx({ x: 766, y: 326, width: 458, height: 76, text: 'PRINT DA IA /\nLOGO AQUI', fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: 2, fill: '#67E8F9', align: 'center' }),
        ],
      },
    ],
  },

  // 14. Fitness / Desafio 30 Dias
  {
    slug: 'yl-fitness-transformacao',
    name: 'Fitness / Desafio 30 Dias',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#F97316',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#140B06', to: '#09090B', angle: 140 },
        elements: [
          sh('rect', { x: 0, y: 0, width: 1280, height: 78, fill: '#F97316' }),
          tx({ x: 40, y: 15, width: 1200, height: 52, text: 'DESAFIO 30 DIAS · RESULTADO REAL SEM ACADEMIA', fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 4, fill: '#09090B', align: 'center' }),
          tx({ x: 56, y: 136, width: 660, height: 150, text: '-8 KG EM', fontFamily: 'Anton', fontSize: 140, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 56, y: 284, width: 660, height: 150, text: '30 DIAS', fontFamily: 'Anton', fontSize: 148, fill: '#FB923C', align: 'left' }),
          sh('rect', { x: 56, y: 472, width: 440, height: 70, fill: '#1C1917', stroke: '#F97316', strokeWidth: 3, cornerRadius: 16 }),
          tx({ x: 56, y: 488, width: 440, height: 42, text: 'DIA 1  →  DIA 30 (TREINO EM CASA)', fontFamily: 'Bebas Neue', fontSize: 34, letterSpacing: 2, fill: '#FDBA74', align: 'center' }),
          sh('rect', { x: 744, y: 120, width: 480, height: 540, fill: '#181310', stroke: '#F97316', strokeWidth: 4, cornerRadius: 26 }),
          tx({ x: 744, y: 360, width: 480, height: 76, text: 'FOTO TRANSFORMAÇÃO', fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: 2, fill: '#FDBA74', align: 'center' }),
        ],
      },
    ],
  },

  // 15. Mistério / Caso Real
  {
    slug: 'yl-misterio-crime',
    name: 'Mistério / Caso Real',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EAB308',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#09090B', to: '#181408', angle: 160 },
        elements: [
          sh('rect', { x: 0, y: 586, width: 1280, height: 66, fill: '#FACC15' }),
          tx({ x: 20, y: 598, width: 1240, height: 44, text: 'ARQUIVO CONFIDENCIAL  ·  CASO NÃO RESOLVIDO  ·  INVESTIGAÇÃO', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 5, fill: '#09090B', align: 'center' }),
          sh('rect', { x: 64, y: 66, width: 520, height: 472, fill: '#141418', stroke: '#52525B', strokeWidth: 3, cornerRadius: 20 }),
          tx({ x: 64, y: 274, width: 520, height: 68, text: 'FOTO DO CASO / CENA', fontFamily: 'Bebas Neue', fontSize: 38, letterSpacing: 2, fill: '#71717A', align: 'center' }),
          tx({ x: 632, y: 92, width: 600, height: 138, text: 'O QUE', fontFamily: 'Anton', fontSize: 130, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 632, y: 224, width: 600, height: 138, text: 'REALMENTE', fontFamily: 'Anton', fontSize: 108, fill: '#EF4444', align: 'left' }),
          tx({ x: 632, y: 344, width: 600, height: 138, text: 'ACONTECEU?', fontFamily: 'Anton', fontSize: 104, fill: '#FACC15', align: 'left' }),
        ],
      },
    ],
  },

  // 16. Vlog / 24 Horas & Bastidores
  {
    slug: 'yl-vlog-viagem',
    name: 'Vlog / 24 Horas & Bastidores',
    category: 'thumbnail',
    width: 1280,
    height: 720,
    accent: '#EF4444',
    badge: 'premium',
    pages: [
      {
        id: 'p1',
        background: { type: 'gradient', from: '#11131A', to: '#1F1215', angle: 135 },
        elements: [
          sh('rect', { x: 44, y: 44, width: 1192, height: 632, fill: '#181820', stroke: '#3F3F46', strokeWidth: 3, cornerRadius: 28 }),
          tx({ x: 44, y: 190, width: 1192, height: 70, text: 'ARRASTE SUA FOTO DE FUNDO AQUI', fontFamily: 'Inter', bold: true, fontSize: 26, letterSpacing: 3, fill: '#52525B', align: 'center' }),
          sh('rect', { x: 84, y: 84, width: 224, height: 52, fill: '#EF4444', cornerRadius: 999 }),
          tx({ x: 84, y: 95, width: 224, height: 34, text: '● VLOG REAL', fontFamily: 'Inter', bold: true, fontSize: 22, letterSpacing: 2, fill: '#FFFFFF', align: 'center' }),
          sh('rect', { x: 84, y: 432, width: 820, height: 204, fill: '#09090B', opacity: 0.88, stroke: '#EF4444', strokeWidth: 3, cornerRadius: 22 }),
          tx({ x: 116, y: 452, width: 760, height: 108, text: '24 HORAS EM...', fontFamily: 'Anton', fontSize: 96, fill: '#FFFFFF', align: 'left' }),
          tx({ x: 118, y: 564, width: 760, height: 48, text: 'Tudo o que aconteceu nos bastidores (sem cortes)', fontFamily: 'Inter', bold: true, fontSize: 26, fill: '#FACC15', align: 'left' }),
        ],
      },
    ],
  },
]

