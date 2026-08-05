export default {
  id: 'onboarding',
  ordem: 9,
  titulo: 'Onboarding que ativa',
  categoria: 'Conversão e produto',
  resumo:
    'O trajeto do cadastro até o primeiro valor, desenhado passo a passo — e os padrões que funcionam.',
  duracao: 12,
  modelos: ['saas', 'app', 'infoproduto'],
  tags: ['onboarding', 'ativação', 'ux', 'produto'],
  blocos: [
    {
      t: 'p',
      texto:
        'Onboarding tem um objetivo, e apenas um: **levar a pessoa ao momento de valor o mais rápido possível**. Tudo que não serve a esse objetivo — por mais bem-intencionado que seja — é atrito disfarçado de boas-vindas.',
    },
    { t: 'h2', texto: 'O princípio da remoção' },
    {
      t: 'p',
      texto:
        'A intuição diz para adicionar: tour, tutorial, vídeo, checklist, mensagem de boas-vindas. Quase sempre a melhoria vem do contrário — remover o que separa a pessoa do valor.',
    },
    {
      t: 'ol',
      itens: [
        '**Liste tudo entre o cadastro e o momento de valor.** Cada campo, tela, confirmação e permissão.',
        '**Marque o que é obrigatório para o valor acontecer.** Costuma ser bem menos do que está lá.',
        '**Adie o resto.** Perfil, preferências, configurações e dados fiscais podem ser pedidos depois.',
        '**Elimine o que não serve a ninguém.** Todo produto tem um campo que ninguém sabe explicar por que existe.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O teste do caminho mais curto',
      texto:
        'Desenhe o caminho mínimo do cadastro ao valor — quantas telas seriam se você removesse tudo que não é indispensável? Compare com o caminho atual. A diferença é a sua oportunidade, e ela costuma ser grande.',
    },
    { t: 'h2', texto: 'Matar a tela vazia' },
    {
      t: 'p',
      texto:
        'A tela vazia é o maior destruidor de ativação em produtos flexíveis. A pessoa entra, vê um espaço em branco com um botão "criar novo" e não sabe o que fazer com aquilo. Três soluções, em ordem de eficácia:',
    },
    {
      t: 'tabela',
      colunas: ['Solução', 'Como funciona', 'Esforço'],
      linhas: [
        [
          'Importar dados existentes',
          'Puxar da ferramenta que a pessoa usava antes',
          'Alto — e o de maior impacto',
        ],
        [
          'Modelos prontos',
          'Oferecer os 5 casos de uso mais comuns já montados',
          'Médio',
        ],
        [
          'Dados de exemplo',
          'Preencher com conteúdo fictício explorável e apagável',
          'Baixo',
        ],
      ],
    },
    { t: 'h2', texto: 'Padrões que funcionam' },
    {
      t: 'checklist',
      itens: [
        '**Um único próximo passo por tela** — duas opções de mesmo peso dobram a chance de não escolher nenhuma',
        '**Checklist de 3 a 5 itens** com progresso visível, aproveitando o efeito da tarefa incompleta',
        '**Personalizar pelo objetivo declarado** — uma pergunta no início ("para que você vai usar?") permite mostrar o caminho certo',
        '**Dica no contexto**, no momento em que a funcionalidade é usada, em vez de tour antecipado que ninguém lembra',
        '**Celebrar o primeiro sucesso** — reconhecer o marco reforça o comportamento',
        '**Retomar de onde parou** quando a pessoa volta, em vez de recomeçar do zero',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O tour de funcionalidades não funciona',
      texto:
        'Aquela sequência de balões apresentando cada botão antes de a pessoa ter um objetivo é ignorada e esquecida. Ela mostra a interface quando o que a pessoa quer é resolver um problema. Substitua por dicas no contexto, disparadas quando a funcionalidade é realmente relevante.',
    },
    { t: 'h2', texto: 'A régua de reengajamento' },
    {
      t: 'p',
      texto:
        'Boa parte dos usuários abandona o onboarding no meio e nunca mais volta — não por desinteresse, mas porque a vida interrompeu. Uma régua simples recupera uma fatia relevante deles.',
    },
    {
      t: 'tabela',
      colunas: ['Momento', 'Mensagem', 'Objetivo'],
      linhas: [
        ['1 hora depois de parar', 'Retomar exatamente do ponto onde parou', 'Recuperar quem foi interrompido'],
        ['24 horas', 'Mostrar o benefício concreto do passo pendente', 'Lembrar o motivo'],
        ['3 dias', 'Oferecer um caminho alternativo mais curto', 'Remover a barreira'],
        ['7 dias', 'Caso de uso de alguém parecido', 'Reacender o interesse'],
        ['14 dias', 'Perguntar o que atrapalhou', 'Aprendizado — e às vezes recuperação'],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A mensagem mais subestimada',
      texto:
        'A última, que apenas pergunta o que atrapalhou. Ela recupera poucos usuários e gera as melhores hipóteses de produto que você vai ter — porque vem de quem tentou e desistiu, o público que nunca responde pesquisa.',
    },
    { t: 'h2', texto: 'Onboarding assistido: quando vale' },
    {
      t: 'p',
      texto:
        'Para tickets mais altos, colocar uma pessoa no processo muda a taxa de ativação de forma dramática. A conta é simples: se o LTV justifica uma hora de alguém do time, vale.',
    },
    {
      t: 'ul',
      itens: [
        'Uma sessão de 30 minutos configurando junto com o cliente resolve o que dez e-mails não resolvem.',
        'Além de ativar, você **descobre onde o produto trava** — cada sessão é um teste de usabilidade gratuito.',
        'Comece manual para aprender, depois automatize os padrões que se repetirem. Esta é a ordem certa.',
      ],
    },
  ],
  aplicarHoje: [
    'Faça o cadastro do seu próprio produto pelo celular e conte quantas telas separam você do valor.',
    'Escolha um passo do onboarding que não é indispensável e mova-o para depois da primeira experiência de valor.',
    'Crie o e-mail de retomada em 24h para quem começa e não termina — é o teste de menor esforço da lista.',
  ],
  relacionados: {
    aulas: ['ativacao-e-aha-moment', 'analise-de-funil'],
    casos: ['notion-templates', 'slack-2000-mensagens', 'linkedin-pymk'],
  },
}
