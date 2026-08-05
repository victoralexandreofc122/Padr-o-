/* Teste da Etapa 3 — Aquisição */

export default {
  id: 'etapa-aquisicao',
  etapa: 'aquisicao',
  titulo: 'Teste — Aquisição',
  descricao:
    'Escolha de canais, SEO e conteúdo, CAC e payback, outbound, parcerias e marketplaces.',
  notaCorte: 70,
  questoes: [
    {
      pergunta:
        'Segundo o framework Bullseye, o que fazer depois de descobrir o canal que funciona?',
      alternativas: [
        {
          texto:
            'Concentrar a maior parte do esforço nele até esgotar seu potencial, preparando o segundo canal antes de a saturação chegar.',
          correta: true,
          explicacao:
            'Correto. Diversificar cedo demais impede qualquer canal de atingir a escala em que fica eficiente. Concentre — e antecipe a saturação.',
        },
        {
          texto: 'Diversificar imediatamente para reduzir o risco de dependência.',
          correta: false,
          explicacao:
            'Diversificar antes de esgotar o canal principal dilui o esforço e atrasa o aprendizado nos dois canais.',
        },
        {
          texto: 'Manter todos os canais testados rodando com orçamento igual.',
          correta: false,
          explicacao:
            'É exatamente o erro que o framework existe para evitar: espalhar esforço até nada funcionar bem.',
        },
        {
          texto: 'Reduzir o investimento para preservar a eficiência do canal.',
          correta: false,
          explicacao:
            'Reduzir investimento em um canal que funciona é deixar crescimento na mesa sem motivo.',
        },
      ],
    },
    {
      pergunta:
        'Seu teto de CAC é R$ 300. Qual orçamento de descoberta é razoável para testar um canal novo?',
      alternativas: [
        {
          texto: 'De R$ 3.000 a R$ 6.000 — algo entre 10 e 20 CACs-alvo.',
          correta: true,
          explicacao:
            'Correto. Menos que isso não produz conversões suficientes para sinal confiável; muito mais é apostar antes de ter evidência.',
        },
        {
          texto: 'R$ 300, equivalente a um CAC, para testar com risco mínimo.',
          correta: false,
          explicacao:
            'Uma única conversão (ou nenhuma) não permite concluir nada sobre o canal.',
        },
        {
          texto: 'R$ 50.000, para ter volume estatístico robusto desde o início.',
          correta: false,
          explicacao:
            'Isso não é teste, é aposta. O orçamento de descoberta existe justamente para limitar a perda enquanto você aprende.',
        },
        {
          texto: 'Todo o orçamento disponível, já que o canal atual está saturado.',
          correta: false,
          explicacao:
            'Migrar tudo para um canal não validado é o caminho mais rápido para uma queda abrupta de receita.',
        },
      ],
    },
    {
      pergunta:
        'Ao avaliar canais, por que comparar apenas o custo por lead (CPL) é perigoso?',
      alternativas: [
        {
          texto:
            'Porque o canal de menor CPL frequentemente traz leads que não ativam e cancelam rápido — sendo, no fim, o mais caro.',
          correta: true,
          explicacao:
            'Correto. É preciso medir até cliente pagante e retenção. Canais mudam completamente de posição no ranking quando você olha até o fim do funil.',
        },
        {
          texto: 'Porque o CPL varia com a sazonalidade e não é comparável entre meses.',
          correta: false,
          explicacao:
            'Sazonalidade existe, mas o problema central é qualidade do lead, não variação temporal.',
        },
        {
          texto: 'Porque as plataformas calculam CPL com metodologias diferentes.',
          correta: false,
          explicacao:
            'Se você mede a conversão no seu próprio sistema, esse problema desaparece. A questão continua sendo o que acontece depois do lead.',
        },
        {
          texto: 'Porque CPL não considera o custo das ferramentas de automação.',
          correta: false,
          explicacao:
            'É um detalhe de cálculo. O risco maior é escalar o canal que traz o cliente errado.',
        },
      ],
    },
    {
      pergunta:
        'Ao escolher palavras-chave para SEO, qual critério deve vir primeiro?',
      alternativas: [
        {
          texto:
            'A intenção comercial do termo — começar pelos transacionais e comerciais, mesmo com volume pequeno.',
          correta: true,
          explicacao:
            'Correto. Eles convertem hoje e financiam o conteúdo de topo, que só compensa depois. A maioria faz o inverso e desiste antes do retorno aparecer.',
        },
        {
          texto: 'O volume de busca mensal, priorizando sempre os maiores.',
          correta: false,
          explicacao:
            'Um termo com 50 mil buscas de curiosos vale menos que um com 300 de gente com cartão na mão.',
        },
        {
          texto: 'A facilidade de ranqueamento, medida pelas ferramentas de SEO.',
          correta: false,
          explicacao:
            'Facilidade importa na escolha entre termos de intenção parecida, mas não deve ser o critério primário.',
        },
        {
          texto: 'A quantidade de conteúdo que os concorrentes já publicaram.',
          correta: false,
          explicacao:
            'Serve para avaliar dificuldade, mas não indica valor comercial do termo para você.',
        },
      ],
    },
    {
      pergunta:
        'Quando o SEO programático (muitas páginas geradas a partir de dados) prejudica o site?',
      alternativas: [
        {
          texto:
            'Quando as páginas são o mesmo texto com a palavra trocada, sem responder à intenção que trouxe a pessoa.',
          correta: true,
          explicacao:
            'Correto. Buscadores penalizam conteúdo gerado em massa sem valor próprio, e a recuperação leva meses. A régua: um humano abriria essa página e teria o problema resolvido?',
        },
        {
          texto: 'Sempre — gerar páginas automaticamente é penalizado por princípio.',
          correta: false,
          explicacao:
            'Não. Casos como o de páginas por integração ou por tipo de template são bem-sucedidos justamente por serem úteis.',
        },
        {
          texto: 'Quando o site tem menos de mil páginas no total.',
          correta: false,
          explicacao: 'O número de páginas não é o critério; a utilidade de cada uma é.',
        },
        {
          texto: 'Quando as páginas são geradas em outro idioma.',
          correta: false,
          explicacao: 'Idioma não é o fator. Conteúdo vazio é.',
        },
      ],
    },
    {
      pergunta:
        'Assinatura de R$ 200/mês, margem bruta de 70%, churn mensal de 5%. Qual é o LTV correto?',
      alternativas: [
        {
          texto: 'R$ 2.800 — receita × margem × tempo de vida (200 × 0,70 × 20 meses).',
          correta: true,
          explicacao:
            'Correto. Tempo de vida = 1 ÷ 0,05 = 20 meses. O LTV deve sempre usar margem bruta, nunca receita.',
        },
        {
          texto: 'R$ 4.000 — receita × tempo de vida (200 × 20).',
          correta: false,
          explicacao:
            'Este é o erro mais caro em growth: calcular LTV sobre receita infla o teto de CAC e leva a pagar demais por cliente.',
        },
        {
          texto: 'R$ 200 — o valor mensal, já que o churn é imprevisível.',
          correta: false,
          explicacao:
            'O churn é justamente o que permite estimar o tempo de vida médio da base.',
        },
        {
          texto: 'R$ 2.400 — receita × 12 meses.',
          correta: false,
          explicacao:
            'Usar 12 meses fixos ignora o churn real e a margem. O tempo de vida aqui é de 20 meses.',
        },
      ],
    },
    {
      pergunta:
        'Sua margem de contribuição é de 25%. Qual ROAS mínimo você precisa apenas para empatar?',
      alternativas: [
        {
          texto: '4,0x — porque o ROAS de equilíbrio é 1 ÷ margem de contribuição.',
          correta: true,
          explicacao:
            'Correto. Com 25% de margem, um ROAS de 3 celebrado em reunião é, na verdade, prejuízo em cada venda.',
        },
        {
          texto: '1,0x — a partir do momento em que a receita supera o investimento.',
          correta: false,
          explicacao:
            'ROAS 1 significa receita igual ao investimento em mídia, sem cobrir produto, frete, taxa e embalagem.',
        },
        {
          texto: '2,5x — o dobro da margem.',
          correta: false,
          explicacao: 'A relação é o inverso da margem (1 ÷ 0,25 = 4), não um múltiplo dela.',
        },
        {
          texto: '1,25x — porque a margem é de 25%.',
          correta: false,
          explicacao:
            'Confunde margem com retorno. Cada R$ 1 de receita só deixa R$ 0,25 para pagar a mídia.',
        },
      ],
    },
    {
      pergunta:
        'Uma empresa com ticket anual de R$ 1.800 quer montar uma operação de outbound. Qual é a avaliação correta?',
      alternativas: [
        {
          texto:
            'A conta dificilmente fecha: o custo humano por reunião e a taxa de fechamento produzem um CAC muito acima do ticket.',
          correta: true,
          explicacao:
            'Correto. Outbound exige ticket alto para pagar o custo de pessoas. Com esse ticket, autosserviço e inbound são caminhos mais viáveis.',
        },
        {
          texto: 'Funciona bem, desde que o time faça alto volume de abordagens diárias.',
          correta: false,
          explicacao:
            'Volume alto com mensagem genérica reduz a taxa de resposta, queima o domínio de e-mail e não resolve a matemática do custo.',
        },
        {
          texto: 'Funciona se a empresa comprar uma base grande de contatos qualificados.',
          correta: false,
          explicacao:
            'Base comprada tem baixa eficácia e risco de LGPD — e continua sem resolver a conta de custo por reunião.',
        },
        {
          texto: 'É o único caminho possível, já que o ticket é baixo demais para mídia paga.',
          correta: false,
          explicacao:
            'Ticket baixo aponta para o oposto: canais de custo variável baixo, como orgânico, produto como canal e indicação.',
        },
      ],
    },
    {
      pergunta:
        'O que faz uma parceria de indicação sobreviver ao longo do tempo?',
      alternativas: [
        {
          texto:
            'Ser estrutural: os dois lados ganham sem precisar de esforço extra contínuo, porque ela está no fluxo de trabalho, no produto ou na remuneração.',
          correta: true,
          explicacao:
            'Correto. Parceria que depende de alguém lembrar de indicar toda semana morre em duas semanas.',
        },
        {
          texto: 'Ter um contrato de exclusividade bem redigido.',
          correta: false,
          explicacao:
            'Contrato não gera comportamento. Parcerias exclusivas frequentemente ficam no papel sem nenhuma execução.',
        },
        {
          texto: 'Oferecer a maior comissão do mercado.',
          correta: false,
          explicacao:
            'Comissão alta atrai atenção inicial, mas não sustenta a parceria se ela exigir esforço constante do parceiro.',
        },
        {
          texto: 'Começar grande, com um lançamento conjunto de alto impacto.',
          correta: false,
          explicacao:
            'Um piloto pequeno com 10 indicações ensina mais e arrisca menos do que um grande anúncio sem execução.',
        },
      ],
    },
    {
      pergunta:
        'Um marketplace de terceiros já representa 75% da sua receita. Qual é a leitura correta?',
      alternativas: [
        {
          texto:
            'É risco estrutural: o canal é alugado e pode encarecer ou fechar sem aviso — é preciso converter esses clientes em relacionamento direto.',
          correta: true,
          explicacao:
            'Correto. Regras de plataforma mudam sem negociação. Use o canal para volume e aprendizado, mas construa deliberadamente o relacionamento direto.',
        },
        {
          texto: 'É excelente: significa que você encontrou o canal dominante.',
          correta: false,
          explicacao:
            'Dominância de um canal que não é seu não é vantagem — é dependência de uma decisão de terceiro.',
        },
        {
          texto: 'É indiferente, desde que a margem esteja positiva.',
          correta: false,
          explicacao:
            'Margem positiva hoje não protege contra aumento de comissão ou mudança de regra amanhã.',
        },
        {
          texto: 'Deve-se sair imediatamente da plataforma para reduzir a dependência.',
          correta: false,
          explicacao:
            'Sair de forma abrupta destrói receita. O caminho é construir os outros canais enquanto a plataforma ainda funciona.',
        },
      ],
    },
  ],
}
