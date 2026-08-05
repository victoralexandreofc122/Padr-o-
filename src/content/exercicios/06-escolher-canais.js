export default {
  id: 'escolher-canais',
  etapa: 'aquisicao',
  etapaNome: 'Aquisição',
  ordem: 1,
  titulo: 'Escolha 3 canais com o framework Bullseye',
  tempo: 45,
  dificuldade: 'Intermediário',
  contexto:
    'A maioria das empresas escolhe canal por hábito ou por moda. Este exercício força a considerar o campo inteiro antes de escolher — e é onde costumam aparecer 2 ou 3 canais que ninguém tinha pensado.',
  enunciado:
    'Percorra a lista de canais possíveis, escreva uma ideia plausível para cada um, escolha 3 prováveis e defina orçamento, critério de sucesso e duração de cada teste.',
  campos: [
    {
      id: 'anel-externo',
      rotulo: 'Uma ideia plausível para cada canal — sem filtrar ainda',
      dica: 'SEO, busca paga, social paga, conteúdo, e-mail, viral, RP, outbound, parcerias, afiliados, plataformas, eventos, palestras, comunidade, offline, display, ferramenta gratuita.',
      linhas: 8,
    },
    {
      id: 'tres',
      rotulo: 'Os 3 canais escolhidos e por quê',
      dica: 'Critérios: meu público está lá? o custo cabe na minha margem? tenho alguma vantagem para executar?',
      linhas: 4,
    },
    {
      id: 'teto-cac',
      rotulo: 'Qual é o seu teto de CAC? (LTV ÷ 3)',
      dica: 'Com LTV calculado sobre margem bruta, nunca sobre receita.',
      linhas: 2,
    },
    {
      id: 'testes',
      rotulo: 'Para cada canal: orçamento, critério de sucesso numérico e duração',
      dica: 'Regra prática: 10 a 20 CACs-alvo por canal, 2 a 4 semanas, critério escrito ANTES.',
      linhas: 5,
    },
    {
      id: 'decisao',
      rotulo: 'O que você fará se bater o critério? E se ficar 20% acima?',
      dica: 'Combinar antes evita a discussão emocional depois.',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Teto de CAC:** LTV de R$ 2.800 (sobre margem) ÷ 3 = **R$ 933**. Este número passa a ser o limite de toda campanha.',
    },
    {
      t: 'p',
      texto:
        '**Escolhidos:** (1) busca paga — existe volume de busca com intenção clara e a margem suporta o clique; (2) parcerias com contadores — eles já atendem meu ICP e ganham comissão; (3) conteúdo respondendo as dúvidas que o comercial mais ouve.',
    },
    {
      t: 'p',
      texto:
        '**Teste de busca paga:** R$ 9.000 (cerca de 10 CACs), 4 semanas. Critério: CAC abaixo de R$ 1.100 com pelo menos 12 clientes pagantes, e ativação desses clientes não inferior a 80% da média geral.',
    },
    {
      t: 'p',
      texto:
        '**Decisão pré-combinada:** bateu → aumento 25% por semana acompanhando o CAC marginal. Ficou até 20% acima → uma iteração de criativo e público, e só. Ficou mais longe → desligo e registro no one-pager de canal.',
    },
  ],
  checklistQualidade: [
    'Considerei todos os canais antes de filtrar, inclusive os improváveis',
    'Meu teto de CAC vem de LTV sobre margem bruta, não sobre receita',
    'Cada teste tem critério numérico escrito antes de começar',
    'O critério inclui qualidade (ativação/retenção), não só volume e custo',
    'Defini o que fazer com cada resultado possível',
  ],
  aulasRelacionadas: ['canais-e-bullseye', 'midia-paga-cac-payback'],
}
