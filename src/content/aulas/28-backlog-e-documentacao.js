export default {
  id: 'backlog-e-documentacao',
  etapa: 'maquina',
  titulo: 'Backlog e documentação de aprendizados',
  resumo:
    'Como construir a memória da empresa — o ativo que sobrevive a trocas de time e impede repetir os mesmos erros.',
  duracao: 13,
  tags: ['processo', 'backlog', 'documentação', 'conhecimento'],
  objetivos: [
    'Manter um backlog que o time realmente usa',
    'Documentar experimentos de forma consultável, não arquivada',
    'Construir o repositório de aprendizados da empresa',
    'Evitar que o conhecimento saia junto com as pessoas',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'O resultado mais valioso de um programa de experimentação não é a soma dos ganhos: é o conhecimento acumulado sobre o próprio cliente. Esse conhecimento é invisível, some quando as pessoas trocam de emprego e é a primeira coisa que se perde numa reestruturação — a menos que alguém o escreva.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O custo de não documentar',
      texto:
        'Uma empresa que troca de time de marketing a cada 18 meses e não documenta refaz os mesmos testes indefinidamente. Ela paga três vezes pelo mesmo aprendizado e nunca constrói vantagem sobre concorrente nenhum.',
    },
    { t: 'h2', texto: 'O backlog que funciona' },
    {
      t: 'p',
      texto:
        'Backlog de growth não é lista de tarefas: é uma fila de **hipóteses priorizadas**. A diferença estrutural é que cada item carrega evidência e critério de sucesso, não apenas uma descrição do que fazer.',
    },
    {
      t: 'tabela',
      colunas: ['Campo', 'Por que existe'],
      linhas: [
        ['Hipótese completa', 'Impede que ideia sem evidência entre na fila'],
        ['Etapa do funil', 'Permite equilibrar o esforço entre as etapas'],
        ['Métrica principal', 'Deixa claro o que o teste move'],
        ['Valor atual e meta', 'Torna o sucesso verificável'],
        ['Score de priorização', 'Ordena sem discussão de opinião'],
        ['Status', 'Backlog, rodando, vencedor, perdedor, inconclusivo'],
        ['Responsável', 'Item sem dono não anda'],
        ['Resultado', 'O que de fato aconteceu'],
        ['**Aprendizado**', 'O campo que sobrevive ao tempo'],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O backlog de 200 itens',
      texto:
        'Um backlog gigante não é sinal de time produtivo: é sinal de que ideias entram sem filtro. Se passou de ~50 itens, o problema não é falta de tempo para executar — é excesso de coisas que nunca deveriam ter entrado. Faça uma limpeza trimestral sem cerimônia.',
    },
    { t: 'h2', texto: 'Regras de higiene do backlog' },
    {
      t: 'checklist',
      itens: [
        'Um único lugar, acessível a todo o time — dois backlogs equivalem a nenhum',
        'Toda entrada é hipótese, com evidência anexada',
        'Score calculado na entrada, não depois',
        'Revisão semanal do topo: scores envelhecem conforme o contexto muda',
        'Limpeza trimestral: o que está há 6 meses no fim da fila vai para o arquivo',
        'Nada é marcado como concluído sem o campo de aprendizado preenchido',
      ],
    },
    { t: 'h2', texto: 'A frase que sobrevive' },
    {
      t: 'p',
      texto:
        'Daqui a um ano ninguém vai reler o documento inteiro do experimento. Vão ler uma frase — se ela existir. Escrever essa frase é o hábito de maior retorno de longo prazo em growth.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Aprendizados úteis',
        itens: [
          '"Reduzir campos do formulário não move conversão nesta etapa — o abandono real acontece antes, na página de preço."',
          '"Nosso público responde a prova social de empresas do mesmo setor, e ignora logo de empresa grande de outro setor."',
          '"Desconto de primeira compra traz volume e piora recompra em 90 dias: o cliente vem pelo preço e vai embora com ele."',
          '"Convite a colegas convertendo 3x melhor quando aparece depois do primeiro projeto criado, não no cadastro."',
        ],
      },
      ruim: {
        titulo: 'Registros que não ensinam nada',
        itens: [
          '"Teste do formulário: não funcionou."',
          '"Variação B venceu com 97% de confiança."',
          '"Não deu resultado, vamos tentar outra coisa."',
          '"Inconclusivo."',
        ],
      },
    },
    {
      t: 'p',
      texto:
        'A diferença é simples: o aprendizado útil fala sobre **o cliente ou o mecanismo**, não sobre o teste. Ele é transferível para outras situações; o registro ruim serve apenas de comprovante de que algo aconteceu.',
    },
    { t: 'h2', texto: 'O repositório de aprendizados' },
    {
      t: 'p',
      texto:
        'Além do backlog operacional, vale manter um documento separado — curto, curado e organizado por tema — com o que a empresa sabe sobre o próprio cliente. É o que uma pessoa nova deveria ler na primeira semana.',
    },
    {
      t: 'exemplo',
      rotulo: 'Estrutura do repositório',
      itens: [
        '**Sobre nosso cliente:** quem compra, por quê, o que consideram antes, qual a objeção mais comum.',
        '**Sobre aquisição:** o que funciona em cada canal, o que já testamos e falhou, custo de referência.',
        '**Sobre ativação:** qual é o nosso aha moment, o que acelera e o que atrapalha chegar nele.',
        '**Sobre retenção:** por que as pessoas saem, quais sinais antecedem o cancelamento.',
        '**Sobre preço:** o que já testamos, como o mercado reage, onde está o limite.',
        '**Cemitério de ideias:** o que já foi testado e não funcionou — com o motivo.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O cemitério de ideias é a seção mais economizadora',
      texto:
        'Toda empresa tem ideias que voltam a cada dois anos com pessoas novas. Uma seção com "já testamos isso, aqui está o que aconteceu e por quê" economiza trimestres inteiros — e evita a conversa em que ninguém lembra direito o que houve.',
    },
    { t: 'h2', texto: 'Onde documentar' },
    {
      t: 'p',
      texto:
        'A ferramenta importa muito menos que a regra. O critério é um só: **o time consegue encontrar a informação em menos de um minuto?** Se não, a documentação existe mas não funciona.',
    },
    {
      t: 'ul',
      itens: [
        '**Planilha:** funciona bem até algumas dezenas de experimentos. Simples, filtrável, todo mundo sabe usar.',
        '**Base de conhecimento (wiki, docs):** melhor para o repositório curado, com busca e organização por tema.',
        '**Ferramenta dedicada de experimentação:** vale quando o volume é alto e a instrumentação já está madura.',
        '**O [backlog do Growth OS](/hipoteses):** já traz os campos de resultado e aprendizado embutidos e exporta em CSV.',
      ],
    },
    { t: 'h2', texto: 'Rituais que mantêm a memória viva' },
    {
      t: 'ol',
      itens: [
        '**Ao propor uma hipótese, consultar o cemitério.** Vira parte do processo, não gentileza. Evita repetição.',
        '**Revisão trimestral dos aprendizados.** Uma hora lendo o que foi registrado no trimestre revela padrões que nenhum teste isolado mostra.',
        '**Onboarding de gente nova pelo repositório.** Quem entra lê o documento antes de propor qualquer coisa — e aprende sobre o cliente em uma tarde.',
        '**Aprendizado do mês na reunião.** Escolher um e comentar em voz alta mantém o conhecimento circulando em vez de dormir em um arquivo.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Comece com o que já aconteceu',
      texto:
        'Você não precisa esperar o próximo teste. Reúna o time por uma hora e escrevam juntos tudo que lembram ter testado nos últimos 12 meses, com o resultado e o motivo. Essa sessão costuma produzir o documento mais útil da empresa — e revelar que várias "certezas" internas nunca foram verificadas.',
    },
  ],
  resumoFinal: [
    'Backlog de growth é fila de hipóteses priorizadas com evidência, não lista de tarefas.',
    'Backlog acima de ~50 itens indica falta de filtro na entrada, não falta de tempo de execução.',
    'O aprendizado útil fala sobre o cliente ou o mecanismo, não sobre o teste — por isso é transferível.',
    'O cemitério de ideias é a seção que mais economiza tempo: impede repetir o que já falhou.',
    'Documentação só funciona se a informação for encontrável em menos de um minuto.',
  ],
  aplicarHoje: [
    'Reúna o time por uma hora e registrem tudo que lembram ter testado nos últimos 12 meses, com resultado e motivo.',
    'Crie a regra: nenhum teste é marcado como concluído sem o aprendizado em uma frase.',
    'Faça uma limpeza no backlog atual, arquivando tudo que está há mais de 6 meses parado no fim da fila.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'netflix-thumbnails'],
    temas: ['cro-landing-pages'],
  },
}
