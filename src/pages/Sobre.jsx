import { Link } from 'react-router-dom'
import { AULAS } from '../content/aulas/index.js'
import { TEMAS } from '../content/temas/index.js'
import { CASOS } from '../content/casos.js'
import { KPIS } from '../content/kpis.js'
import { GLOSSARIO } from '../content/glossario.js'
import { MATERIAIS } from '../content/materiais.js'

export default function Sobre() {
  return (
    <div className="reading">
      <div className="page-head">
        <div className="page-eyebrow">Sobre</div>
        <h1 className="page-title">Como este material foi construído</h1>
        <p className="page-sub">
          Transparência sobre método, fontes e limites — para você saber em que
          confiar e o que precisa validar no seu contexto.
        </p>
      </div>

      <div className="prosa">
        <h2>O que é o Growth OS</h2>
        <p>
          Um manual educativo e um sistema de execução de growth marketing que roda
          inteiramente no seu navegador. Não há servidor, não há conta e não há
          coleta de dados: tudo o que você escreve fica salvo apenas neste
          dispositivo, e você pode exportar um backup a qualquer momento em{' '}
          <Link to="/meus-dados">Meus dados</Link>.
        </p>

        <h2>Regra de integridade dos números</h2>
        <p>
          Growth é uma área cheia de números que circulam sem origem. Aqui a regra é
          explícita:
        </p>
        <ul className="lista-marcada">
          <li>
            <strong>Casos de sucesso:</strong> números só aparecem quando foram
            divulgados publicamente pela própria empresa ou reportados pela
            imprensa, sempre com a marcação da origem e da época. Onde não existe
            número público confiável, o caso é descrito qualitativamente — sem
            métrica inventada.
          </li>
          <li>
            <strong>Faixas de referência de KPIs:</strong> são pontos de partida
            para conversa, não metas nem promessas. Elas variam enormemente por
            setor, ticket, canal e maturidade. Compare-se principalmente com o seu
            próprio histórico.
          </li>
          <li>
            <strong>Frameworks:</strong> AARRR (Dave McClure), teste de PMF (Sean
            Ellis), Bullseye (Gabriel Weinberg e Justin Mares), RICE (Intercom),
            PXL (ConversionXL), Jobs To Be Done (Clayton Christensen e outros) e o
            conceito de product-market fit (popularizado por Marc Andreessen) são
            creditados aos seus autores ao longo do conteúdo.
          </li>
        </ul>

        <div className="callout callout-warn">
          <div className="callout-title">O limite honesto deste material</div>
          <p>
            Nenhum conteúdo genérico conhece o seu mercado, a sua margem ou o seu
            cliente. Tudo aqui é ponto de partida a ser testado no seu contexto —
            inclusive as recomendações do diagnóstico, que são derivadas das suas
            próprias respostas e não de uma auditoria da sua operação.
          </p>
        </div>

        <h2>O que está incluído</h2>
        <div className="table-wrap">
          <table>
            <tbody>
              <tr>
                <td>Aulas na trilha guiada</td>
                <td className="num">{AULAS.length}</td>
              </tr>
              <tr>
                <td>Temas específicos</td>
                <td className="num">{TEMAS.length}</td>
              </tr>
              <tr>
                <td>Casos de sucesso</td>
                <td className="num">{CASOS.length}</td>
              </tr>
              <tr>
                <td>KPIs documentados</td>
                <td className="num">{KPIS.length}</td>
              </tr>
              <tr>
                <td>Termos no glossário</td>
                <td className="num">{GLOSSARIO.length}</td>
              </tr>
              <tr>
                <td>Materiais para baixar</td>
                <td className="num">{MATERIAIS.length}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Privacidade</h2>
        <p>
          O site não usa cookies de rastreamento, não envia dados para nenhum
          servidor e funciona offline depois de carregado. Suas respostas de
          diagnóstico, hipóteses, KPIs e anotações ficam no{' '}
          <code>localStorage</code> do navegador. Limpar os dados do navegador apaga
          tudo — por isso o botão de exportar backup existe.
        </p>

        <h2>Como usar em equipe</h2>
        <p>
          Como não há contas, o compartilhamento é feito por arquivo: exporte o JSON
          em <Link to="/meus-dados">Meus dados</Link> e envie para quem precisa
          importar. Para relatórios, use o botão "Baixar PDF" presente em aulas,
          diagnóstico, materiais e painéis.
        </p>
      </div>
    </div>
  )
}
