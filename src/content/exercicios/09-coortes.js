export default {
  id: 'coortes',
  etapa: 'retencao',
  etapaNome: 'Ativação e Retenção',
  ordem: 2,
  titulo: 'Monte sua tabela de coortes e leia a curva',
  tempo: 50,
  dificuldade: 'Intermediário',
  contexto:
    'A retenção média mistura safras e esconde a piora. Este exercício revela se as mudanças dos últimos meses estão funcionando — e se existe product-market fit.',
  enunciado:
    'Monte a tabela de coortes dos últimos 6 meses, faça as duas leituras (horizontal e vertical) e classifique o formato da sua curva para chegar ao diagnóstico.',
  campos: [
    {
      id: 'tabela',
      rotulo: 'Sua tabela: safra de entrada nas linhas, meses de vida nas colunas',
      dica: 'Ex.: Janeiro | 420 | 100% | 68% | 54% | 48% | 45% | 44%',
      linhas: 8,
    },
    {
      id: 'horizontal',
      rotulo: 'Leitura horizontal — a curva de uma safra estabiliza ou vai a zero?',
      dica: 'Se estabiliza acima de zero, existe um núcleo para quem o produto importa. Isso é PMF.',
      linhas: 3,
    },
    {
      id: 'vertical',
      rotulo: 'Leitura vertical — comparando M1 entre safras, está melhorando?',
      dica: 'É a única leitura que prova impacto das suas mudanças.',
      linhas: 3,
    },
    {
      id: 'formato',
      rotulo: 'Qual formato a sua curva tem, e qual o diagnóstico?',
      dica: 'Queda em D1-D7 = ativação · vai a zero = falta PMF · cai no mês 3-6 = valor se esgota · queda em mês específico = cobrança.',
      linhas: 3,
    },
    {
      id: 'churn',
      rotulo: 'Qual percentual dos seus cancelamentos é involuntário (falha de pagamento)?',
      dica: 'É o mais barato de recuperar e o mais ignorado.',
      linhas: 2,
    },
    {
      id: 'acao',
      rotulo: 'A ação prioritária que sai desta análise',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Leitura horizontal:** a safra de janeiro cai forte até M3 e estabiliza em torno de 44%. Existe um núcleo fiel — há product-market fit para um segmento.',
    },
    {
      t: 'p',
      texto:
        '**Leitura vertical:** em M1, a retenção subiu de 68% (janeiro) para 81% (maio). As mudanças no onboarding feitas em março estão funcionando, e isso não apareceria na média geral.',
    },
    {
      t: 'p',
      texto:
        '**Formato:** queda concentrada entre M0 e M1, depois estabilização. Diagnóstico: o problema é de **ativação**, não de produto — quem chega ao valor permanece.',
    },
    {
      t: 'p',
      texto:
        '**Churn involuntário:** 23% dos cancelamentos foram falha de cobrança. **Ação prioritária:** implantar a régua de novas tentativas (D+1, D+3, D+7) e o aviso de vencimento de cartão — receita que já era nossa.',
    },
  ],
  checklistQualidade: [
    'Separei por safra de entrada, não olhei a média geral',
    'Fiz as duas leituras: horizontal e vertical',
    'Classifiquei o formato da curva e cheguei a um diagnóstico',
    'Separei churn voluntário de involuntário',
    'A ação prioritária decorre do diagnóstico, não de uma preferência',
  ],
  aulasRelacionadas: ['retencao-e-coortes', 'product-market-fit'],
}
