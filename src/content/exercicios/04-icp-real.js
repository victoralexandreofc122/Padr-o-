export default {
  id: 'icp-real',
  etapa: 'pesquisa',
  etapaNome: 'Pesquisa',
  ordem: 1,
  titulo: 'Descubra seu ICP real comparando clientes',
  tempo: 50,
  dificuldade: 'Intermediário',
  contexto:
    'O ICP que a empresa acredita ter quase nunca é o ICP que os dados mostram. Este exercício substitui a suposição pela evidência — e costuma produzir a descoberta mais desconfortável e mais útil do trimestre.',
  enunciado:
    'Liste seus 20 melhores clientes (ficam mais tempo, pagam bem e dão pouco trabalho) e os 10 que saíram mais rápido ou deram mais prejuízo. Encontre o que separa os dois grupos e escreva o ICP e os critérios de exclusão.',
  campos: [
    {
      id: 'melhores',
      rotulo: 'Os 20 melhores — o que eles têm em comum?',
      dica: 'Setor, porte, cargo de quem comprou, canal de origem, problema que tinham, o que usavam antes, urgência.',
      linhas: 5,
    },
    {
      id: 'piores',
      rotulo: 'Os 10 piores — o que eles têm em comum?',
      dica: 'Este grupo é tão informativo quanto o primeiro e quase sempre é ignorado.',
      linhas: 4,
    },
    {
      id: 'icp',
      rotulo: 'ICP em até 3 linhas, com critérios objetivos e verificáveis',
      dica: 'Objetivo significa que outra pessoa consegue aplicar o critério sem te perguntar nada.',
      linhas: 3,
    },
    {
      id: 'exclusao',
      rotulo: 'Três critérios de exclusão — quem NÃO é seu cliente',
      dica: 'São eles que dão ao time comercial permissão para recusar.',
      linhas: 3,
    },
    {
      id: 'validacao',
      rotulo: 'Evidência: clientes dentro do ICP retêm mais que os de fora?',
      dica: 'Se a retenção for igual, seu ICP ainda é opinião com formatação bonita. Volte e procure outro corte.',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Melhores (software de gestão):** clínicas com 3 a 15 profissionais, que já usavam algum sistema (mesmo ruim), com alguém dedicado à recepção. Compraram depois de crescer e sentir a desorganização.',
    },
    {
      t: 'p',
      texto:
        '**Piores:** profissionais autônomos sozinhos (não têm quem configure) e redes com mais de 30 unidades (exigem integração que não temos). Também os que nunca usaram nenhum sistema — ciclo de educação longo demais.',
    },
    {
      t: 'p',
      texto:
        '**ICP:** clínicas de 3 a 15 profissionais, com recepção dedicada, que já usam algum sistema hoje. **Exclusão:** autônomo sozinho, rede com 30+ unidades, quem nunca usou sistema algum.',
    },
    {
      t: 'p',
      texto:
        '**Validação:** clientes dentro do perfil retêm cerca de 3x mais em 12 meses e abrem menos da metade dos chamados de suporte. O ICP se sustenta.',
    },
  ],
  checklistQualidade: [
    'Usei dados reais de clientes, não impressão sobre o mercado',
    'Analisei também o grupo dos piores clientes',
    'Meus critérios são objetivos — outra pessoa consegue aplicá-los sozinha',
    'Escrevi critérios de exclusão explícitos',
    'Confirmei a diferença de retenção entre quem está dentro e fora do perfil',
  ],
  aulasRelacionadas: ['icp-persona-jtbd', 'pesquisa-qualitativa'],
}
