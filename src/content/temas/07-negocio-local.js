export default {
  id: 'negocio-local',
  ordem: 7,
  titulo: 'Growth para negócio local',
  categoria: 'Por modelo de negócio',
  resumo:
    'Clínica, restaurante, salão, academia, oficina: growth com raio geográfico limitado e reputação como principal ativo.',
  duracao: 12,
  modelos: ['local'],
  tags: ['negócio local', 'serviço', 'reputação', 'busca local'],
  blocos: [
    {
      t: 'p',
      texto:
        'Growth para negócio local não é uma versão simplificada de growth: é uma versão **mais restrita** e por isso mais exigente. O mercado tem tamanho fixo — quem mora ou trabalha no raio de alguns quilômetros —, e isso muda a matemática por completo.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A consequência do mercado limitado',
      texto:
        'Com público finito, você não cresce trazendo gente nova indefinidamente. Cresce fazendo **quem já veio voltar mais vezes** e **trazer outras pessoas**. Retenção e indicação não são etapas do funil aqui: são o modelo de negócio.',
    },
    { t: 'h2', texto: 'As três alavancas, em ordem' },
    {
      t: 'ol',
      itens: [
        '**Retorno.** Quantos dos clientes atendidos voltam em 6 meses? Cada ponto ganho aqui vale mais do que qualquer anúncio, porque não custa nada.',
        '**Frequência e ticket.** Serviço adicional, pacote, plano mensal, produto complementar. Muda o resultado sem precisar de um cliente novo sequer.',
        '**Novos clientes.** A mais cara e a mais limitada pelo tamanho do mercado.',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'A conta de um negócio local',
      itens: [
        'Uma clínica atende 200 clientes por mês, com ticket de R$ 180 e retorno em 6 meses de 25%.',
        '**Aumentar o retorno para 45%:** 40 atendimentos a mais por mês, sem gastar em mídia — R$ 7.200 mensais.',
        '**Conseguir os mesmos 40 atendimentos por anúncio**, com CAC de R$ 60: R$ 2.400 de custo por mês, todo mês.',
        'Mesmo resultado. Um dos caminhos custa uma régua de lembrete; o outro custa quase R$ 29 mil por ano.',
      ],
    },
    { t: 'h2', texto: 'Reputação pública é o funil' },
    {
      t: 'p',
      texto:
        'Em negócio local, avaliações públicas funcionam como página de vendas: são o que a pessoa consulta antes de decidir. Nota e quantidade de avaliações movem a demanda mais do que qualquer campanha.',
    },
    {
      t: 'checklist',
      itens: [
        'Perfil no mapa e nos diretórios completo: horário, fotos reais, serviços, telefone e link de agendamento',
        'Processo definido para pedir avaliação — logo após um atendimento bem-sucedido, não por e-mail em massa',
        'Toda avaliação respondida, principalmente as negativas, com solução concreta e sem defensiva',
        'Fotos atualizadas do espaço e do resultado do serviço (com autorização)',
        'Perguntas frequentes respondidas no próprio perfil',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Uma avaliação negativa mal respondida custa mais que dez positivas',
      texto:
        'Quem lê avaliações presta atenção especial em como o negócio reage ao problema. Resposta defensiva ou agressiva afasta clientes que nunca teriam sabido do caso. Resposta que resolve converte o próprio problema em prova de confiabilidade.',
    },
    { t: 'h2', texto: 'Busca local: o canal de melhor custo' },
    {
      t: 'p',
      texto:
        'Quem busca "dentista perto de mim" tem intenção altíssima e decide em minutos. É o tráfego mais qualificado que existe para negócio local, e uma parte relevante dele é gratuita.',
    },
    {
      t: 'ul',
      itens: [
        '**Ficha do negócio completa e ativa** costuma render mais do que anúncio, e não custa nada.',
        '**Publicações e fotos recentes** sinalizam que o negócio está funcionando.',
        '**Página para cada serviço e bairro atendido**, quando o volume de busca justifica.',
        '**Agendamento online** reduz a barreira entre a decisão e a marcação — telefone que não atende perde cliente.',
      ],
    },
    { t: 'h2', texto: 'Fazendo o cliente voltar' },
    {
      t: 'tabela',
      colunas: ['Mecanismo', 'Como aplicar'],
      linhas: [
        [
          'Próximo agendamento na saída',
          'Marcar o retorno antes de o cliente ir embora — o mais eficaz de todos',
        ],
        [
          'Lembrete no ciclo natural',
          'Mensagem no intervalo típico do serviço (3, 6 ou 12 meses)',
        ],
        [
          'Pacote ou plano',
          'Vender um conjunto de atendimentos garante retorno e melhora o caixa',
        ],
        [
          'Programa de fidelidade',
          'Benefício percebido a cada N atendimentos, simples de entender',
        ],
        [
          'Contato de resgate',
          'Lista de quem não volta há mais de X meses, trabalhada mensalmente',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O mais simples e o mais esquecido',
      texto:
        'Agendar o próximo atendimento enquanto o cliente ainda está no balcão elimina a necessidade de convencê-lo de novo depois. É a ação de maior retorno em quase todo negócio local — e não custa nada além de perguntar.',
    },
    { t: 'h2', texto: 'O que medir' },
    {
      t: 'ul',
      itens: [
        '**Taxa de retorno em 6 meses** — a métrica-guia deste modelo.',
        '**Taxa de ocupação da agenda** — capacidade ociosa é margem perdida que não volta.',
        '**Taxa de falta (no-show)** — atacável com confirmação e lembrete.',
        '**Novas avaliações por mês e nota média** — o funil público.',
        '**Percentual de clientes vindos de indicação** — o termômetro da satisfação real.',
      ],
    },
  ],
  aplicarHoje: [
    'Calcule quantos dos clientes atendidos há 6 meses voltaram — esse número é a sua maior alavanca.',
    'Defina o processo de pedir avaliação logo após um atendimento bem-sucedido e treine a equipe.',
    'Passe a oferecer o agendamento do próximo atendimento antes de o cliente sair.',
  ],
  relacionados: {
    aulas: ['retencao-e-coortes', 'referral-e-loops-virais', 'canais-e-bullseye'],
    casos: ['nubank-convites', 'magalu-digitalizacao'],
  },
}
