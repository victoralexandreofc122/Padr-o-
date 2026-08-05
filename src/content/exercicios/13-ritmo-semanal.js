export default {
  id: 'montar-ritmo',
  etapa: 'maquina',
  etapaNome: 'Máquina de Growth',
  ordem: 1,
  titulo: 'Monte o ritmo semanal e o campo de jogo do time',
  tempo: 40,
  dificuldade: 'Intermediário',
  contexto:
    'Growth falha por falta de ritmo e de mandato, não por falta de ideias. Este exercício produz os dois artefatos que resolvem isso — e ambos cabem em uma página.',
  enunciado:
    'Defina o campo de jogo (o que pode ser testado sem aprovação), monte a agenda semanal e escolha as métricas pelas quais o esforço de growth será avaliado.',
  campos: [
    {
      id: 'campo-livre',
      rotulo: 'Pode testar livremente (sem pedir permissão)',
      dica: 'Ex.: páginas de captação, e-mails de ciclo de vida, onboarding, textos do produto, ordem de telas.',
      linhas: 3,
    },
    {
      id: 'campo-alinhar',
      rotulo: 'Precisa de alinhamento prévio',
      dica: 'Ex.: tabela de preços, posicionamento, comunicação com a base inteira.',
      linhas: 2,
    },
    {
      id: 'campo-fora',
      rotulo: 'Fora do escopo',
      dica: 'Ex.: qualquer coisa com implicação jurídica, contratual, fiscal ou de segurança de dados.',
      linhas: 2,
    },
    {
      id: 'salvaguarda',
      rotulo: 'Salvaguarda automática',
      dica: 'Ex.: qualquer teste é interrompido se a métrica principal cair mais de 15%.',
      linhas: 2,
    },
    {
      id: 'agenda',
      rotulo: 'Sua agenda semanal: dia, horário e responsável de cada ritual',
      dica: 'Reunião de decisão, implementação, análise dos testes encerrados, priorização do próximo lote.',
      linhas: 4,
    },
    {
      id: 'fontes',
      rotulo: 'Como o backlog será abastecido continuamente?',
      dica: 'Agende no calendário: análise de funil mensal, 5 entrevistas por mês, leitura semanal dos cancelamentos.',
      linhas: 3,
    },
    {
      id: 'metricas',
      rotulo: 'Como o esforço de growth será avaliado?',
      dica: 'Nunca por taxa de vitória. Use experimentos concluídos com aprendizado documentado.',
      linhas: 2,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Campo livre:** landing pages, e-mails de ciclo de vida, fluxo de onboarding, textos dentro do produto, ordem das telas, comunicação de preço na página (não o preço em si).',
    },
    {
      t: 'p',
      texto:
        '**Precisa alinhar:** tabela de preços, proposta de valor, nome e posicionamento, qualquer envio para a base inteira. **Fora:** contratos, termos de uso, tratamento de dados pessoais. **Salvaguarda:** interrupção automática se a métrica principal cair mais de 15%.',
    },
    {
      t: 'p',
      texto:
        '**Agenda:** segunda 10h — reunião de 45 min (decisões e lote da semana, conduzida pela Ana). Terça a quinta — implementação. Quinta 16h — análise dos testes encerrados. Sexta 11h — priorização de 30 min.',
    },
    {
      t: 'p',
      texto:
        '**Abastecimento:** primeira segunda do mês reservada para análise de funil; 5 entrevistas agendadas todo mês; leitura das respostas de cancelamento toda sexta. **Avaliação:** experimentos concluídos com aprendizado documentado + evolução da taxa de ativação.',
    },
  ],
  checklistQualidade: [
    'O campo de jogo cabe em meia página e é específico',
    'Existe uma salvaguarda automática definida',
    'A agenda tem dia, horário e responsável — não é uma intenção',
    'As fontes de abastecimento do backlog estão no calendário',
    'A métrica de avaliação não incentiva testar só o óbvio',
  ],
  aulasRelacionadas: ['time-de-growth', 'ritmo-semanal', 'backlog-e-documentacao'],
}
