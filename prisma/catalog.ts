export function unsplash(id: string, w: number, h: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

export type CatalogCourse = {
  title: string;
  slug: string;
  synopsis: string;
  photo: string;
};

export const catalog: { name: string; slug: string; courses: CatalogCourse[] }[] = [
  {
    name: "Devocionais diários",
    slug: "devocionais",
    courses: [
      { title: "Antes de você nascer", slug: "rotina-com-deus", synopsis: "Ele já tinha um plano traçado para você. Uma superprodução exclusiva LUMEN que revela a verdade por trás da sua caminhada.", photo: "/devocional-antes.jpg" },
      { title: "Devocional 14/08", slug: "devocional-14-08", synopsis: "Palavra do dia. Um versículo, um foco, um passo.", photo: "/devocional-14.jpg" },
      { title: "Devocional 15/08", slug: "devocional-15-08", synopsis: "Palavra do dia. Um versículo, um foco, um passo.", photo: "/devocional-15.jpg" },
      { title: "Devocional 16/08", slug: "devocional-16-08", synopsis: "Palavra do dia. Um versículo, um foco, um passo.", photo: "/devocional-16.jpg" },
      { title: "Devocional 17/08", slug: "devocional-17-08", synopsis: "Palavra do dia. Um versículo, um foco, um passo.", photo: "/devocional-17.jpg" },
      { title: "Devocional 18/08", slug: "devocional-18-08", synopsis: "Palavra do dia. Um versículo, um foco, um passo.", photo: "/devocional-18.jpg" },
    ],
  },
  {
    name: "Casamento Forte",
    slug: "casamento-forte",
    courses: [
      { title: "Aliança", slug: "alianca", synopsis: "O pacto do casamento: compromisso, fidelidade e propósito a dois.", photo: "photo-1519741497674-611481863552" },
      { title: "Intimidade", slug: "intimidade", synopsis: "Proximidade emocional e espiritual que sustenta a aliança.", photo: "photo-1516589178581-6cd7833ae3b2" },
      { title: "Conflitos", slug: "conflitos", synopsis: "Brigar sem destruir. Verdade, escuta e o limite do respeito.", photo: "photo-1522673607200-164d1b6ce486" },
      { title: "Reconciliação", slug: "reconciliacao", synopsis: "Perdoar de verdade e reconstruir o que o orgulho quebrou.", photo: "photo-1465495976277-4387d4b0b4c6" },
    ],
  },
  {
    name: "Vida com Deus",
    slug: "vida-com-deus",
    courses: [
      { title: "Vida de Oração", slug: "vida-de-oracao", synopsis: "Oração como respiração — não só pedido, mas comunhão.", photo: "photo-1438032005730-c779502df39b" },
      { title: "Jejum", slug: "jejum", synopsis: "Abrir mão do prato para abrir espaço à voz de Deus.", photo: "photo-1509440159596-0249088772ff" },
      { title: "Intimidade com Deus", slug: "intimidade-com-deus", synopsis: "Ir além do culto: um Deus que quer ser conhecido.", photo: "photo-1438232992991-995b7058bbb3" },
      { title: "Disciplina Espiritual", slug: "disciplina-espiritual", synopsis: "Hábitos que formam o caráter: Palavra, silêncio e obediência.", photo: "photo-1444664361762-afba083a4d77" },
    ],
  },
  {
    name: "Finanças do Reino",
    slug: "financas-do-reino",
    courses: [
      { title: "Dinheiro", slug: "dinheiro", synopsis: "O dinheiro como ferramenta, não como senhor.", photo: "photo-1579621970563-ebec7560ff3e" },
      { title: "Dívidas", slug: "dividas", synopsis: "Sair do aperto com plano, verdade e sem vergonha tóxica.", photo: "photo-1554224155-6726b3ff858f" },
      { title: "Generosidade", slug: "generosidade", synopsis: "Dar com alegria: dízimo, oferta e o cuidado com o próximo.", photo: "photo-1532629345422-7515f3d16bb6" },
      { title: "Prosperidade com Responsabilidade", slug: "prosperidade-com-responsabilidade", synopsis: "Crescer sem idolatrar o crescimento. Mordomia de verdade.", photo: "photo-1633158829585-23ba8f7c8caf" },
    ],
  },
  {
    name: "Trabalho & Propósito",
    slug: "trabalho-e-proposito",
    courses: [
      { title: "Carreira", slug: "carreira", synopsis: "Decisões de rota com vocação, não só com salário.", photo: "photo-1521737711867-e3b97375f902" },
      { title: "Negócios", slug: "negocios", synopsis: "Empreender com ética, excelência e medo do Senhor.", photo: "photo-1454165804606-c3d57bc86b40" },
      { title: "Vocação", slug: "vocacao", synopsis: "O chamado no ofício — Deus no escritório, na obra e na mesa.", photo: "photo-1507679799987-c73779587ccf" },
      { title: "Excelência", slug: "excelencia", synopsis: "Fazer bem feito como ato de adoração.", photo: "photo-1497366216548-37526070297c" },
    ],
  },
  {
    name: "Casa em Ordem",
    slug: "casa-em-ordem",
    courses: [
      { title: "Rotina", slug: "rotina", synopsis: "O ritmo da casa: manhã, refeições e o fim do caos.", photo: "photo-1484154218962-a197022b5858" },
      { title: "Organização", slug: "organizacao", synopsis: "Menos bagunça, mais paz. Sistemas simples que duram.", photo: "photo-1556909114-f6e7ad7d3136" },
      { title: "Finanças Domésticas", slug: "financas-domesticas", synopsis: "O orçamento da casa sem briga e sem planilha de teatro.", photo: "photo-1554224154-26032ffc0d07" },
      { title: "Casa e Casamento", slug: "casa-e-casamento", synopsis: "A casa como altar: duas pessoas, um teto, um propósito.", photo: "photo-1600210492486-724fe5c67fb0" },
    ],
  },
  {
    name: "Antes de Dormir",
    slug: "antes-de-dormir",
    courses: [
      { title: "Devocional Noturno", slug: "devocional-noturno", synopsis: "Encerrar o dia em paz: Palavra curta, oração e descanso.", photo: "photo-1513694203232-719a280e022f" },
      { title: "Conteúdos Leves", slug: "conteudos-leves", synopsis: "Histórias e reflexões suaves para a última hora do dia.", photo: "photo-1419242902214-272b3f66ee7a" },
    ],
  },
  {
    name: "Tempos Difíceis",
    slug: "tempos-dificeis",
    courses: [
      { title: "Luto", slug: "luto", synopsis: "Chorar com esperança. Deus no vale, não só no palco.", photo: "photo-1470071459604-3b5ec3a7fe05" },
      { title: "Crise", slug: "crise", synopsis: "Quando o chão some: fé prática no meio do vendaval.", photo: "photo-1534274988757-a28bf1a57c17" },
      { title: "Desemprego", slug: "desemprego", synopsis: "Identidade além do crachá. Provisão e próximo passo.", photo: "photo-1544027993-37dbfe43562a" },
      { title: "Doença", slug: "doenca", synopsis: "Corpo frágil, fé firme. Cuidar, pedir e não desistir.", photo: "photo-1576091160399-112ba8d25d1d" },
      { title: "Ansiedade", slug: "ansiedade", synopsis: "Entregar o amanhã. Práticas e Palavra para a mente acelerada.", photo: "photo-1474418397713-7ede21d49118" },
    ],
  },
  {
    name: "Batalha Espiritual",
    slug: "batalha-espiritual",
    courses: [
      { title: "Tentação", slug: "tentacao", synopsis: "A saída existe. Como resistir sem teatro e sem recaída cega.", photo: "photo-1478760329108-5c3ed9d495a0" },
      { title: "Oração de Guerra", slug: "oracao-de-guerra", synopsis: "Orar quando o combate é real: autoridade, jejum e persistência.", photo: "photo-1519681393784-d120267933ba" },
      { title: "Discernimento", slug: "discernimento", synopsis: "Separar a voz de Deus do barulho — e da própria vontade.", photo: "photo-1506905925346-21bda4d32df4" },
      { title: "Vida Espiritual", slug: "vida-espiritual", synopsis: "Armadura no dia a dia: verdade, fé e um coração vigiado.", photo: "photo-1472214103451-9374bd1c798e" },
    ],
  },
];
