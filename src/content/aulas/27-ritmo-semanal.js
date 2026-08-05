export default {
  id: 'ritmo-semanal',
  etapa: 'maquina',
  titulo: 'O ritmo semanal de growth',
  resumo:
    'Como transformar experimentação em rotina que sobrevive a semanas ruins — e por que o ritmo vale mais que a genialidade.',
  duracao: 13,
  tags: ['processo', 'ritmo', 'reunião', 'gestão'],
  objetivos: [
    'Montar a pauta da reunião semanal de growth',
    'Manter velocidade de experimentação constante',
    'Evitar que a reunião vire relatório de atividade',
    'Sustentar o ritmo quando os resultados demoram',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Growth não falha por falta de boas ideias. Falha por falta de ritmo. Times que rodam 4 experimentos por mês, todos os meses, superam com folga times que rodam 15 em um trimestre e param nos dois seguintes — porque o aprendizado é composto e a interrupção zera o acúmulo.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A matemática do ritmo',
      texto:
        'Com uma taxa de acerto de ~20%, rodar 4 experimentos por mês produz cerca de 10 ganhos por ano. Rodar 1 por mês produz 2. A diferença entre os dois times não é inteligência: é cadência.',
    },
    { t: 'h2', texto: 'A semana padrão' },
    {
      t: 'tabela',
      colunas: ['Quando', 'O quê', 'Saída concreta'],
      linhas: [
        [
          'Segunda, 45 min',
          'Reunião de growth',
          'Decisões tomadas e lote da semana definido',
        ],
        [
          'Segunda a quarta',
          'Implementação dos testes priorizados',
          'Experimentos no ar',
        ],
        [
          'Ao longo da semana',
          'Alimentação do backlog com novas hipóteses',
          'Hipóteses com evidência anexada',
        ],
        [
          'Quinta',
          'Análise dos testes que encerraram',
          'Resultado + aprendizado documentado',
        ],
        [
          'Sexta, 30 min',
          'Priorização do próximo lote',
          'Backlog ordenado para a segunda',
        ],
      ],
    },
    { t: 'h2', texto: 'A pauta de 45 minutos' },
    {
      t: 'p',
      texto:
        'Esta reunião existe para **tomar decisões**, não para relatar atividade. Se ninguém decide nada, ela deveria ter sido um documento.',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Métricas — 8 minutos',
          texto:
            'North Star, métricas de cada etapa do funil e alertas. Comente apenas o que saiu do padrão. Ler o painel inteiro em voz alta é o jeito mais rápido de matar a reunião.',
        },
        {
          titulo: 'Testes concluídos — 12 minutos',
          texto:
            'Para cada um: resultado, decisão (escalar, iterar ou matar) e aprendizado em uma frase. A decisão sai na reunião, não "depois com calma".',
        },
        {
          titulo: 'Testes em andamento — 5 minutos',
          texto:
            'Só o que está bloqueado ou fora do previsto. Teste rodando conforme o plano não precisa de tempo de reunião.',
        },
        {
          titulo: 'Priorização do próximo lote — 15 minutos',
          texto:
            'Revisar o topo do backlog, aplicar o método de priorização e escolher os testes da semana. Cada um sai com responsável e data.',
        },
        {
          titulo: 'Um aprendizado externo — 5 minutos',
          texto:
            'Alguém traz algo de fora: um caso, um estudo, uma mudança de plataforma. Mantém o time olhando além do próprio painel e leva ideias novas ao backlog.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'As cinco regras que salvam a reunião',
      itens: [
        '**Painel atualizado antes.** O tempo da reunião é para decidir, não para carregar dados.',
        '**Toda decisão sai com responsável e data.** Sem isso, é conversa.',
        '**Discussão que passa de 5 minutos vira reunião separada.** Duas pessoas resolvem depois; oito não precisam assistir.',
        '**Teste sem aprendizado documentado não pode ser marcado como concluído.**',
        '**A reunião acontece mesmo com poucos resultados.** Cancelar por "não ter nada" é como o ritmo morre.',
      ],
    },
    { t: 'h2', texto: 'Como manter o backlog sempre abastecido' },
    {
      t: 'p',
      texto:
        'O gargalo mais comum não é implementação — é ficar sem hipóteses boas. Um backlog vazio força o time a testar o que sobrou, e a qualidade despenca. Fontes que garantem abastecimento contínuo:',
    },
    {
      t: 'ul',
      itens: [
        '**Uma análise de funil por mês.** Sempre gera de 3 a 5 hipóteses ancoradas em perda absoluta.',
        '**Cinco entrevistas por mês.** Produzem hipóteses que nenhum painel revelaria.',
        '**Leitura semanal das respostas de cancelamento.** Fonte contínua e gratuita.',
        '**Iteração dos vencedores.** Todo teste que ganha aponta uma direção com mais ganho disponível.',
        '**Revisão dos perdedores antigos.** Contexto muda; uma hipótese descartada há um ano pode fazer sentido agora.',
      ],
    },
    { t: 'h2', texto: 'Quando o ritmo quebra' },
    {
      t: 'tabela',
      colunas: ['Sintoma', 'Causa provável', 'Correção'],
      linhas: [
        [
          'Testes demoram semanas para subir',
          'Dependência da fila de engenharia',
          'Negociar capacidade fixa ou ferramenta sem código',
        ],
        [
          'A reunião virou relatório',
          'Ninguém tem autoridade para decidir ali',
          'Definir quem decide e decidir na hora',
        ],
        [
          'Backlog vazio',
          'Nenhuma fonte contínua de hipótese',
          'Agendar análise de funil e entrevistas no calendário',
        ],
        [
          'Só testes triviais',
          'Time cobrado por taxa de vitória',
          'Trocar a métrica para experimentos concluídos',
        ],
        [
          'Aprendizados não registrados',
          'Documentação é opcional',
          'Tornar obrigatório para marcar como concluído',
        ],
        [
          'Reunião cancelada com frequência',
          'Prioridade percebida como baixa',
          'Liderança presente nas primeiras semanas',
        ],
      ],
    },
    { t: 'h2', texto: 'Sustentando o ritmo em meses ruins' },
    {
      t: 'p',
      texto:
        'Vão existir trimestres em que quase nada vence. É estatisticamente esperado — com 20% de acerto, sequências de 8 derrotas seguidas acontecem com frequência. O risco não é o resultado ruim: é o time concluir que "experimentação não funciona aqui" e voltar a decidir por opinião.',
    },
    {
      t: 'ul',
      itens: [
        '**Comunique a taxa de acerto desde o começo.** Se todos sabem que 8 em 10 não vencem, uma sequência ruim não vira crise de confiança.',
        '**Celebre aprendizado, não só vitória.** Um teste que derrubou quatro hipóteses erradas do backlog economizou meses.',
        '**Mostre o acumulado.** Um gráfico com o efeito somado dos vencedores ao longo do ano coloca a sequência ruim em perspectiva.',
        '**Misture os tamanhos.** Combine testes pequenos e prováveis com apostas grandes. Só apostas grandes gera longos períodos sem nada.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Material pronto',
      texto:
        'A [pauta da reunião semanal](/material/template-growth-meeting) está pronta para imprimir, e o [playbook de experimentação](/material/playbook-experimentacao) traz o ciclo completo com as regras que protegem o programa.',
    },
  ],
  resumoFinal: [
    'Ritmo constante vence volume concentrado: aprendizado é composto e a interrupção zera o acúmulo.',
    'A reunião semanal existe para decidir; toda decisão sai com responsável e data.',
    'Backlog vazio é o gargalo mais comum — agende análise de funil e entrevistas no calendário.',
    'Nunca cobre taxa de vitória: isso faz o time testar só o óbvio e evitar as perguntas grandes.',
    'Comunique a taxa de acerto desde o início para que sequências ruins não virem crise de confiança.',
  ],
  aplicarHoje: [
    'Marque a reunião semanal de growth no calendário, com a pauta de 45 minutos, e não cancele.',
    'Agende no calendário a análise de funil mensal e as 5 entrevistas do mês — são a fonte do backlog.',
    'Defina quem tem autoridade para decidir escalar, iterar ou matar durante a reunião.',
  ],
  relacionados: {
    casos: ['booking-experimentacao'],
    temas: ['cro-landing-pages'],
  },
}
