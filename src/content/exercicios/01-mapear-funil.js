export default {
    id: 'mapear-funil',
    etapa: 'fundamentos',
    etapaNome: 'Fundamentos',
    titulo: 'Mapeie o funil do seu negócio com números reais',
    tempo: 45,
    dificuldade: 'Iniciante',
    contexto:
      'Este é o exercício de maior retorno de toda a trilha. Sem o funil quantificado, qualquer decisão de growth é palpite — e a maioria das empresas nunca fez essa conta.',
    enunciado:
      'Preencha as cinco etapas do funil do seu negócio com o evento medível de cada uma e o número real do último mês fechado. Ao final, identifique a etapa com a maior perda absoluta de pessoas.',
    campos: [
      {
        id: 'aquisicao',
        rotulo: 'Aquisição — evento e número do último mês',
        dica: 'Ex.: "visitantes únicos no site: 18.400"',
        linhas: 2,
      },
      {
        id: 'ativacao',
        rotulo: 'Ativação — evento e número',
        dica: 'Qual comportamento indica que a pessoa experimentou o valor? Ex.: "criou o primeiro projeto: 210"',
        linhas: 2,
      },
      {
        id: 'retencao',
        rotulo: 'Retenção — evento e número',
        dica: 'Ex.: "ainda ativos 30 dias depois: 96"',
        linhas: 2,
      },
      {
        id: 'receita',
        rotulo: 'Receita — evento e número',
        dica: 'Ex.: "clientes pagantes novos: 63 · ticket médio: R$ 240"',
        linhas: 2,
      },
      {
        id: 'indicacao',
        rotulo: 'Indicação — evento e número',
        dica: 'Ex.: "clientes que indicaram alguém: 4". Se você não mede, escreva "não medimos" — isso já é um achado.',
        linhas: 2,
      },
      {
        id: 'gargalo',
        rotulo: 'Qual passagem perde mais gente em números absolutos?',
        dica: 'Calcule a perda de cada passagem (etapa anterior − etapa atual) e aponte a maior.',
        linhas: 3,
      },
      {
        id: 'lacunas',
        rotulo: 'Quais números você não conseguiu levantar?',
        dica: 'Cada lacuna aqui é um item do seu plano de instrumentação.',
        linhas: 3,
      },
    ],
    modeloResposta: [
      {
        t: 'p',
        texto:
          '**Exemplo preenchido — SaaS B2B:** Aquisição: 20.000 visitantes. Ativação: 600 cadastros → 210 criaram o primeiro projeto. Retenção: 147 ativos em D30. Receita: 63 pagantes, ticket R$ 290. Indicação: 5 clientes indicaram.',
      },
      {
        t: 'p',
        texto:
          '**Gargalo:** a passagem visitante → cadastro perde 19.400 pessoas em números absolutos, mas é uma perda esperada em topo de funil. A passagem que mais chama atenção é cadastro → ativação: 390 pessoas de 600 (65%) somem sem nunca criar um projeto. Dobrar a ativação de 35% para 70% levaria os pagantes de 63 para ~126 sem um real a mais em mídia.',
      },
      {
        t: 'p',
        texto:
          '**Lacunas encontradas:** não sabemos quantos clientes indicaram (não há rastreamento de origem por indicação) e não conseguimos separar retenção por canal de aquisição. Ambos entram no plano de instrumentação.',
      },
    ],
    checklistQualidade: [
      'Todos os números vêm de uma fonte real, não de estimativa de cabeça',
      'O evento de ativação é específico do meu produto, não uma definição genérica',
      'Calculei perda absoluta, não apenas percentual',
      'Anotei explicitamente o que não consigo medir hoje',
    ],
    aulasRelacionadas: ['funil-aarrr-e-flywheel', 'analise-de-funil'],
  }
