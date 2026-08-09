import { Link } from 'react-router-dom'

export default function Ajuda() {
  return (
    <div className="reading">
      <div className="page-head">
        <div className="page-eyebrow">Transparência</div>
        <h1 className="page-title">Como a conta é feita</h1>
        <p className="page-sub">
          Nenhum número aqui sai de caixa-preta. Estas são todas as fórmulas que o app
          usa, com o exemplo de uma fornada de pão francês do começo ao fim.
        </p>
      </div>

      <h2 className="section-title">1. Custo de cada insumo</h2>
      <p>
        Você cadastra como compra; o app calcula quanto vale a menor unidade. A perda é
        rendimento, não acréscimo: se 10% do que entra vira aparo, o que sobrou precisa
        pagar o que se perdeu.
      </p>
      <div className="formula">
        <div className="formula-nome">Custo por grama (ou ml, ou unidade)</div>
        <div className="formula-corpo">
          preço da compra ÷ quantidade convertida ÷ (1 − perda%)
        </div>
        <div className="formula-nota">
          Farinha: R$ 105 por 25 kg, com 1% de perda → 105 ÷ 25.000 g ÷ 0,99 ={' '}
          <strong>R$ 0,004242 por grama</strong>, ou R$ 4,24 o quilo aproveitado.
        </div>
      </div>

      <h2 className="section-title">2. Custo da hora de trabalho</h2>
      <p>
        Salário não é custo: custo é salário mais encargos, dividido pelas horas em que
        a pessoa realmente produz.
      </p>
      <div className="formula">
        <div className="formula-nome">Custo da hora</div>
        <div className="formula-corpo">salário × (1 + encargos%) ÷ horas do mês</div>
        <div className="formula-nota">
          Padeiro: 2.400 × 1,80 ÷ 220 h = <strong>R$ 19,64 por hora</strong>. Uma
          fornada que toma 90 minutos custa R$ 29,45 de mão de obra.
        </div>
      </div>

      <h2 className="section-title">3. Custo da hora de máquina</h2>
      <div className="formula">
        <div className="formula-nome">Custo da hora de equipamento</div>
        <div className="formula-corpo">potência (kW) × preço do kWh + manutenção por hora</div>
        <div className="formula-nota">
          Forno de 12 kW a R$ 0,95 o kWh, com R$ 1,50 de manutenção: 12 × 0,95 + 1,50 ={' '}
          <strong>R$ 12,90 por hora</strong>. Equipamento a gás e veículo entram com
          potência 0 e o gasto todo em manutenção.
        </div>
      </div>

      <h2 className="section-title">4. Rateio do custo fixo</h2>
      <p>
        Aluguel, contador e internet não pertencem a nenhum produto — e é justamente por
        isso que costumam ficar de fora do preço. Há três formas de distribuí-los, e
        você escolhe em <Link to="/fixos">Custos fixos</Link>:
      </p>
      <div className="formula">
        <div className="formula-nome">Por hora de produção (padrão)</div>
        <div className="formula-corpo">
          custo fixo do mês ÷ horas produtivas do mês × horas do lote
        </div>
        <div className="formula-nota">
          R$ 4.720 ÷ 260 h = R$ 18,15 por hora de produção. A fornada de 1h30 carrega{' '}
          <strong>R$ 27,23</strong> de estrutura.
        </div>
      </div>
      <div className="formula">
        <div className="formula-nome">Por unidade produzida</div>
        <div className="formula-corpo">custo fixo do mês ÷ unidades do mês × rendimento do lote</div>
      </div>
      <div className="formula">
        <div className="formula-nome">Percentual sobre o custo direto</div>
        <div className="formula-corpo">custo direto × percentual definido</div>
        <div className="formula-nota">
          Menos preciso, mas serve enquanto você ainda não mediu horas nem volume.
        </div>
      </div>

      <h2 className="section-title">5. Custo do lote e da unidade</h2>
      <div className="formula">
        <div className="formula-nome">Custo total</div>
        <div className="formula-corpo">
          matéria-prima + embalagem + mão de obra + máquina + avulsos = custo direto
          <br />
          custo direto + rateio do fixo = custo do lote
          <br />
          custo do lote ÷ rendimento = custo por unidade
        </div>
        <div className="formula-nota">
          A fornada: R$ 46,51 de insumos + R$ 29,45 de mão de obra + R$ 17,46 de
          máquinas (masseira, câmara de fermentação e forno) = R$ 93,43 de custo direto.
          Somando R$ 27,23 de estrutura, o lote sai por R$ 120,66 — e cada um dos 300
          pães, por <strong>R$ 0,40</strong>.
        </div>
      </div>

      <h2 className="section-title">6. Sub-receitas</h2>
      <p>
        Quando uma receita entra em outra — massa base dentro do sonho, brigadeiro dentro
        do bolo de pote — o app calcula a sub-receita inteira e cobra só a fração usada.
      </p>
      <div className="formula">
        <div className="formula-nome">Fração da sub-receita</div>
        <div className="formula-corpo">
          custo direto da sub-receita × (quantidade usada ÷ rendimento dela)
        </div>
        <div className="formula-nota">
          Entra o <em>custo direto</em>, não o custo total: o rateio do fixo é aplicado
          uma única vez, no produto final. Cobrá-lo também na sub-receita seria pagar o
          aluguel duas vezes. As horas de trabalho da sub-receita, essas, são somadas
          proporcionalmente — o rateio por hora precisa delas.
        </div>
      </div>

      <h2 className="section-title">7. Tempo ativo e tempo de espera</h2>
      <p>
        As 5 horas de fermentação antes do forno ocupam o dia, mas não consomem mão de
        obra. Por isso a ficha separa os dois: <strong>tempo ativo</strong> paga gente e
        puxa o rateio; <strong>tempo de espera</strong> entra só no planejamento do
        ciclo. Se a câmara de fermentação fica ligada durante a espera, lance-a como
        máquina — aí sim há consumo.
      </p>

      <h2 className="section-title">8. Preço de venda</h2>
      <p>
        Aqui está o erro mais caro da precificação, e o motivo deste app existir. Somar
        margem “por fora” (custo × 1,40) não entrega 40% de margem: imposto e taxa do
        cartão saem <em>do preço</em>, não do custo.
      </p>
      <div className="formula">
        <div className="formula-nome">Preço para uma margem desejada</div>
        <div className="formula-corpo">custo ÷ (1 − (margem% + taxas%) ÷ 100)</div>
        <div className="formula-nota">
          Pão de R$ 0,40, margem de 40%, taxas de 8,5% → 0,40 ÷ (1 − 0,485) ={' '}
          <strong>R$ 0,78</strong>. Pelo cálculo “por fora” o preço seria R$ 0,56 e a
          margem real, 20,1% — metade do que se imaginava.
        </div>
      </div>
      <div className="formula">
        <div className="formula-nome">O caminho inverso: já vendo por X</div>
        <div className="formula-corpo">
          lucro = preço − custo − (preço × taxas%)
          <br />
          margem% = lucro ÷ preço × 100
        </div>
      </div>

      <h2 className="section-title">9. Ponto de equilíbrio</h2>
      <div className="formula">
        <div className="formula-nome">Quantas unidades pagam a estrutura</div>
        <div className="formula-corpo">
          custo fixo do mês ÷ margem de contribuição por unidade
        </div>
        <div className="formula-nota">
          Margem de contribuição é o que sobra de cada venda depois do custo variável e
          das taxas — antes do custo fixo. Se ela for zero ou negativa, não existe ponto
          de equilíbrio: vender mais só aumenta o prejuízo.
        </div>
      </div>

      <h2 className="section-title">10. Lucro por hora</h2>
      <p>
        O indicador que muda decisão. Dois produtos com a mesma margem podem pagar sua
        hora de forma muito diferente — e quando a agenda é o gargalo, é o lucro por
        hora que diz qual encomenda vale a pena aceitar.
      </p>
      <div className="formula">
        <div className="formula-nome">Lucro por hora de produção</div>
        <div className="formula-corpo">lucro do lote ÷ horas de trabalho ativo</div>
      </div>

      <div className="callout callout-warn">
        <div className="callout-title">O que este app não faz</div>
        <p style={{ marginBottom: 0 }}>
          Ele calcula custo e preço, não contabilidade. Não apura imposto (as taxas aqui
          são percentuais aproximados sobre a venda), não controla estoque, não emite
          nota e não substitui seu contador. Para decidir regime tributário ou fechar o
          mês, fale com quem é da área.
        </p>
      </div>
    </div>
  )
}
