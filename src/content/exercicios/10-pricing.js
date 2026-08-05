export default {
  id: 'revisar-pricing',
  etapa: 'retencao',
  etapaNome: 'Ativação e Retenção',
  ordem: 3,
  titulo: 'Revise seu preço e desenhe o caminho de expansão',
  tempo: 45,
  dificuldade: 'Intermediário',
  contexto:
    'Preço é a alavanca de maior impacto por unidade de esforço e a menos testada. Este exercício produz uma proposta concreta de estrutura de planos e um caminho de crescimento dentro da base.',
  enunciado:
    'Analise seu eixo de cobrança, a estrutura de planos e o caminho de expansão. Termine com uma hipótese de preço pronta para testar.',
  campos: [
    {
      id: 'eixo',
      rotulo: 'Qual é o seu eixo de cobrança hoje? Ele acompanha o sucesso do cliente?',
      dica: 'Bom eixo faz o cliente pagar mais quando está tendo mais sucesso, não quando está sofrendo.',
      linhas: 3,
    },
    {
      id: 'valor',
      rotulo: 'Quanto valor econômico você entrega a um cliente típico por mês?',
      dica: 'Economia de tempo, redução de erro, receita adicional, custo evitado. Compare com o que você cobra.',
      linhas: 3,
    },
    {
      id: 'planos',
      rotulo: 'Sua estrutura de planos: entrada, principal e âncora',
      dica: 'Se não existe um plano acima do principal, o principal parece o caro.',
      linhas: 4,
    },
    {
      id: 'limite',
      rotulo: 'Se você tem plano gratuito: onde o limite aperta?',
      dica: 'Precisa doer depois de a pessoa perceber valor, nunca antes.',
      linhas: 3,
    },
    {
      id: 'expansao',
      rotulo: 'O que faria um cliente atual pagar mais no ano que vem, sem venda ativa?',
      dica: 'Se a resposta for "nada", sua receita depende inteiramente de aquisição.',
      linhas: 3,
    },
    {
      id: 'hipotese',
      rotulo: 'Hipótese de preço para testar (só em clientes novos)',
      dica: 'Meça receita por visitante, não conversão. Acompanhe até a retenção.',
      linhas: 4,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Eixo atual:** por assento. Problema: o cliente compartilha login para economizar, o que distorce nossos dados de uso. **Alternativa:** cobrar por volume de pedidos processados — acompanha o crescimento real do cliente.',
    },
    {
      t: 'p',
      texto:
        '**Valor entregue:** economizamos cerca de 12 horas/mês da recepção, o que equivale a algo em torno de R$ 900. Cobramos R$ 199 — há espaço confortável para reposicionar o preço.',
    },
    {
      t: 'p',
      texto:
        '**Planos:** hoje temos apenas R$ 99 e R$ 199. Falta a âncora. Proposta: criar um plano de R$ 449 com integrações avançadas e relatórios — mesmo vendendo pouco, ele deve deslocar a escolha para o de R$ 199.',
    },
    {
      t: 'p',
      texto:
        '**Hipótese:** "Porque entregamos ~R$ 900/mês de valor e cobramos R$ 199, acreditamos que criar um plano âncora de R$ 449 e reposicionar o principal em R$ 279 para novos clientes vai aumentar a receita por visitante. Saberemos que funcionou se a receita por visitante subir ao menos 15% em 6 semanas, sem piora na retenção em D90."',
    },
  ],
  checklistQualidade: [
    'Avaliei se o eixo de cobrança acompanha o sucesso do cliente',
    'Estimei o valor econômico entregue e comparei com o preço',
    'Verifiquei se existe um plano âncora acima do principal',
    'A hipótese de preço mede receita por visitante, não conversão',
    'O teste está restrito a clientes novos, preservando quem já está na base',
  ],
  aulasRelacionadas: ['monetizacao-e-pricing', 'desenho-de-experimentos'],
}
