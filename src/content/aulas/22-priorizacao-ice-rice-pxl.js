export default {
  id: 'priorizacao-ice-rice-pxl',
  etapa: 'experimentacao',
  titulo: 'Priorização: ICE, RICE e PXL',
  resumo:
    'Como escolher o que testar primeiro sem que a decisão seja de quem fala mais alto.',
  duracao: 14,
  tags: ['experimentação', 'priorização', 'ice', 'rice', 'pxl', 'backlog'],
  objetivos: [
    'Aplicar ICE, RICE e PXL e saber quando cada um serve',
    'Reconhecer o viés que cada método reduz e o que nenhum deles resolve',
    'Manter um backlog ordenado que o time realmente usa',
    'Evitar as distorções mais comuns na pontuação',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Priorizar é onde o viés entra pela porta da frente. Sem método explícito, a decisão fica com quem tem mais senioridade, mais insistência ou mais carisma — e o backlog vira lista de preferências pessoais. Nenhum método é perfeito; qualquer método explícito é melhor do que nenhum.',
    },
    { t: 'h2', texto: 'ICE — rápido e subjetivo' },
    {
      t: 'formula',
      nome: 'ICE',
      corpo: 'ICE = (Impacto + Confiança + Facilidade) ÷ 3',
      nota: 'Cada componente numa escala de 1 a 10.',
    },
    {
      t: 'ul',
      itens: [
        '**Impacto:** se der certo, quanto move a métrica principal?',
        '**Confiança:** qual a chance de dar certo, dada a evidência que você tem?',
        '**Facilidade:** quão rápido dá para implementar e medir?',
      ],
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Use ICE quando',
        itens: [
          'O backlog tem menos de 30 itens',
          'O time é pequeno e conversa todo dia',
          'Você está começando e precisa de ritmo, não de rigor',
          'Os experimentos têm tamanho parecido entre si',
        ],
      },
      ruim: {
        titulo: 'ICE falha quando',
        itens: [
          'Cada pessoa pontua numa escala mental diferente',
          'Backlog grande, com itens de tamanhos muito distintos',
          'Alguém quer "vender" a própria ideia com notas altas',
          'Ninguém explica por que deu aquela nota',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O conserto que salva o ICE',
      texto:
        'Exija **uma frase de justificativa por nota**. "Confiança 8 porque quatro entrevistas apontaram esse atrito" é auditável; "confiança 8" sozinho é opinião com aparência de número. Essa única regra resolve a maior parte dos problemas do método.',
    },
    { t: 'h2', texto: 'RICE — mais rigoroso' },
    {
      t: 'formula',
      nome: 'RICE',
      corpo: 'RICE = (Alcance × Impacto × Confiança) ÷ Esforço',
      nota: 'Alcance em pessoas/período · Impacto na escala 0,25 a 3 · Confiança em % · Esforço em pessoa-semanas.',
    },
    {
      t: 'p',
      texto:
        'A grande vantagem do RICE sobre o ICE é o **alcance**: ele obriga você a estimar quantas pessoas serão realmente afetadas. Isso mata automaticamente as ideias que parecem boas mas atingem 40 usuários.',
    },
    {
      t: 'tabela',
      colunas: ['Impacto', 'Significa'],
      linhas: [
        ['3', 'Massivo — muda o comportamento de forma evidente'],
        ['2', 'Alto'],
        ['1', 'Médio'],
        ['0,5', 'Baixo'],
        ['0,25', 'Mínimo'],
      ],
      nota: 'Escala proposta pelo time da Intercom, que criou o método.',
    },
    {
      t: 'exemplo',
      rotulo: 'RICE comparando duas ideias',
      itens: [
        '**Ideia A — redesenhar a tela de configurações:** alcance 300/mês (poucos entram lá), impacto 2, confiança 70%, esforço 4 semanas. RICE = (300 × 2 × 0,7) ÷ 4 = **105**.',
        '**Ideia B — simplificar o cadastro:** alcance 6.000/mês, impacto 1, confiança 80%, esforço 1 semana. RICE = (6.000 × 1 × 0,8) ÷ 1 = **4.800**.',
        'A ideia B tem impacto individual menor e vence por 45 vezes. Sem calcular o alcance, a discussão duraria uma reunião inteira e provavelmente terminaria na ideia A, que parece mais ambiciosa.',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Onde o RICE é manipulado',
      texto:
        'O esforço é o denominador — subestimá-lo infla o score de forma desproporcional. Quem propõe a ideia tende a achar que "é rapidinho". A regra que resolve: **quem implementa estima o esforço, não quem propõe.**',
    },
    { t: 'h2', texto: 'PXL — trocando achismo por verificação' },
    {
      t: 'p',
      texto:
        'O PXL, criado pela ConversionXL, ataca o problema central dos dois anteriores: as notas são inventadas. Em vez de escalas, ele usa perguntas **binárias e verificáveis**, com pesos diferentes.',
    },
    {
      t: 'tabela',
      colunas: ['Pergunta', 'Peso'],
      linhas: [
        ['A mudança está acima da dobra (visível sem rolar)?', '1'],
        ['A mudança é notável em menos de 5 segundos?', '1'],
        ['O teste adiciona ou remove algum elemento (não só muda estilo)?', '1'],
        ['Roda em uma página de alto tráfego?', '1'],
        ['Foi motivado por dados quantitativos?', '2'],
        ['Foi motivado por dados qualitativos?', '2'],
        ['Foi motivado por teste de usabilidade ou gravação?', '2'],
        ['Ataca um atrito ou objeção conhecida do cliente?', '1'],
        ['Dá para implementar em até 1 semana?', '1'],
      ],
      nota: 'Total máximo de 12 pontos. Adaptado do framework PXL da ConversionXL.',
    },
    {
      t: 'p',
      texto:
        'Repare no que os pesos privilegiam: os três critérios de peso 2 são todos sobre **origem em evidência**. O método está dizendo, na estrutura, que a fonte da ideia importa mais que a opinião sobre ela.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Por que o PXL funciona bem em times grandes',
      texto:
        'As respostas são verificáveis: "foi motivado por dados quantitativos?" tem uma resposta objetiva que qualquer pessoa confere. Isso remove a disputa de opinião da priorização — que é exatamente onde ela mais atrapalha.',
    },
    { t: 'h2', texto: 'Qual escolher' },
    {
      t: 'tabela',
      colunas: ['Situação', 'Método', 'Por quê'],
      linhas: [
        ['Time pequeno começando agora', 'ICE', 'Rápido, cria ritmo, baixa cerimônia'],
        ['Backlog grande e heterogêneo', 'RICE', 'Alcance e esforço separam o que importa'],
        ['Otimização de conversão (CRO)', 'PXL', 'Feito para esse contexto, remove subjetividade'],
        ['Time grande com disputa política', 'PXL', 'Critérios verificáveis encerram discussão'],
        ['Roadmap de produto', 'RICE', 'Lida bem com itens de tamanhos muito diferentes'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A verdade sobre os métodos',
      texto:
        'Nenhum deles prevê o resultado — todos organizam a discussão. O ganho real vem de **aplicar o mesmo método a todas as ideias, de forma consistente**, não de escolher o método perfeito. Trocar de método a cada trimestre destrói a comparabilidade do backlog.',
    },
    { t: 'h2', texto: 'Mantendo o backlog vivo' },
    {
      t: 'checklist',
      itens: [
        'Um único lugar, acessível a todo o time',
        'Toda ideia entra como hipótese, não como tarefa',
        'Score calculado no momento da entrada, não depois',
        'Revisão semanal do topo da lista — os scores envelhecem',
        'Status visível: backlog, rodando, vencedor, perdedor, inconclusivo',
        'Campo de aprendizado obrigatório para marcar como concluído',
        'Limpeza trimestral: o que está há 6 meses no fim da fila provavelmente nunca vai rodar',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O backlog que ninguém abre',
      texto:
        'Um backlog com 200 itens é uma lista de desejos, não uma ferramenta de priorização. Se ele passou de ~50, o problema não é falta de tempo para executar: é excesso de itens que nunca deveriam ter entrado.',
    },
  ],
  resumoFinal: [
    'ICE é rápido e subjetivo; exija uma frase de justificativa por nota para salvá-lo.',
    'RICE acrescenta alcance e esforço — e mata as ideias que parecem boas mas atingem pouca gente.',
    'PXL substitui notas inventadas por perguntas verificáveis, com peso maior para origem em evidência.',
    'Quem implementa estima o esforço; quem propõe sempre subestima.',
    'Consistência vale mais que a escolha do método: aplicar o mesmo a tudo é o que gera comparabilidade.',
  ],
  aplicarHoje: [
    'Escolha um método e aplique-o a todas as ideias do seu backlog atual, sem exceção.',
    'Recalcule o esforço dos cinco itens do topo com quem realmente vai implementar.',
    'Elimine do backlog tudo que está lá há mais de 6 meses sem nunca subir na fila.',
  ],
  relacionados: {
    casos: ['booking-experimentacao'],
    temas: ['cro-landing-pages'],
  },
}
