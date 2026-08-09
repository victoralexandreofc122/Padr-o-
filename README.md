# Padrão

Dois sites estáticos, um repositório, um build.

| Site | O que é | Endereço |
| --- | --- | --- |
| **Growth OS** | Manual educativo e sistema de execução de Growth Marketing | [/Padrao/](https://victoralexandreofc122.github.io/Padrao/) |
| **Custos & Preço** | Calculadora de custo de produção e preço de venda, por negócio | [/Padrao/custos/](https://victoralexandreofc122.github.io/Padrao/custos/) |

Cada um é um app independente, com navegação, identidade e dados próprios. Eles
compartilham os tokens de design e alguns utilitários (formatação em pt-BR,
exportação de CSV), e nada mais — inclusive o `localStorage` de cada um usa seu
próprio prefixo, então os dados não se misturam.

---

# Growth OS

**Manual educativo + sistema de execução de Growth Marketing.** Um site único onde
você aprende o método completo e, ao mesmo tempo, executa: diagnostica a empresa,
descobre o gargalo real, gera hipóteses priorizadas e monta o painel de KPIs.

Funciona para qualquer tipo de negócio — SaaS, e-commerce, marketplace, app,
infoproduto, serviço B2B ou negócio local. Tudo em português.

## O que tem dentro

| Módulo | O que faz |
| --- | --- |
| **Trilha guiada** | **30 aulas** em 6 etapas, em ordem deliberada, com progresso salvo |
| **Temas específicos** | **18 aprofundamentos** por modelo de negócio e por disciplina |
| **Testes** | **7 provas, 72 questões** com explicação em todas as alternativas |
| **Exercícios** | **15 exercícios** aplicados ao seu negócio, com modelo de resposta |
| **Casos de sucesso** | **33 casos** destrinchados até o princípio replicável |
| **Diagnóstico de growth** | **9 dimensões, 45 perguntas** → score, gargalo e plano 30/60/90 |
| **Criador de hipóteses** | ICE/RICE/PXL, **102 ideias de experimento** e backlog com aprendizado |
| **Sistema de KPIs** | **61 indicadores**, 7 painéis por modelo de negócio e 5 calculadoras |
| **Biblioteca** | **16 materiais**: playbooks e checklists (PDF) e planilhas (CSV) |
| **Glossário** | **125 termos** de growth explicados sem jargão |

A ordem da trilha é deliberada: ela ensina a diagnosticar antes de adquirir e a
reter antes de escalar — porque atacar o funil na ordem em que ele é desenhado
é o erro mais caro e mais comum em growth.

## Como rodar

```bash
npm install
npm run dev           # desenvolvimento em http://localhost:5173
npm run build         # produção em dist/ — os dois sites de uma vez
npm run preview       # serve o build gerado
npm run build:single  # arquivo único em dist-single/growth-os.html
npm run verificar     # confere o motor de cálculo do Custos & Preço
```

Requer Node 18 ou superior. Em desenvolvimento, o Growth OS fica em `/` e o
Custos & Preço em `/custos/`.

## Como publicar

O build é 100% estático e usa caminhos relativos (`base: './'`) com roteamento por
hash, então funciona em qualquer hospedagem — inclusive em subpasta — sem
configuração de servidor.

### GitHub Pages

O site está no ar em **https://victoralexandreofc122.github.io/Padrao/**.

O workflow `.github/workflows/deploy.yml` republica a cada push nas branches
listadas no gatilho: build com Node 20, upload do `dist/` e `deploy-pages`.

Dois ajustes iniciais exigiram permissão de administrador e não podem ser feitos
pelo token do Actions (`Resource not accessible by integration`):

1. **Settings → Pages → Source: GitHub Actions** — cria o site do Pages.
2. **Settings → Environments → github-pages → Deployment branches** — o ambiente
   grava a branch padrão vigente quando o Pages é ativado e recusa qualquer
   outra. Um deploy vindo de branch não autorizada falha em dois segundos, sem
   executar nenhum passo e sem log — só a anotação do run explica o motivo.

Por causa de (2), o gatilho do workflow inclui a branch de desenvolvimento além
de `main`. Liberando `main` (ou "All branches") nessa tela, o gatilho pode voltar
a ser apenas `[main, master]`.

### Arquivo único

`npm run build:single` gera **um** `growth-os.html` com JS e CSS embutidos —
cerca de 1 MB. Ele abre com duplo clique, sem servidor e sem internet, e serve
para enviar por e-mail, guardar em pendrive ou publicar onde só cabe uma página.

O custo é perder a divisão por rota: o arquivo único carrega o acervo inteiro de
uma vez. Para uso na web, prefira `npm run build`.

## Seus dados

Não há servidor, conta ou coleta de dados. Progresso, respostas de diagnóstico,
hipóteses, KPIs e anotações ficam no `localStorage` do navegador. A página
**Meus dados** exporta e importa um backup em JSON — use-a antes de limpar o cache
ou ao trocar de computador.

## Como o conteúdo é construído

Todo o material editorial vive em `src/content/` como **dados** (arrays de blocos
tipados), não como JSX. Um único `BlockRenderer` transforma esses blocos em
página. Isso mantém o estilo uniforme entre dezenas de conteúdos, faz a busca
global funcionar sobre o texto real e permite que qualquer página imprima bem em
PDF com o mesmo CSS.

Para adicionar uma aula, basta criar um arquivo em `src/content/aulas/` — o
`import.meta.glob` do Vite recolhe automaticamente. O mesmo vale para temas.

### Regra de integridade dos números

Números de casos de sucesso só entram quando foram divulgados publicamente pela
empresa ou reportados pela imprensa, sempre com a origem e a época declaradas.
Onde não há número público confiável, o caso é descrito qualitativamente — nunca
com métrica inventada. Faixas de referência de KPIs são pontos de partida de
mercado, não metas nem promessas.

## Estrutura

```
src/
  components/   Layout, BlockRenderer, gráficos SVG, impressão
  content/      Todo o material editorial (aulas, temas, casos, KPIs, ...)
  lib/          storage, cálculos de growth, priorização, busca, formatação
  pages/        Uma página por rota
  styles/       Tokens de design, base, layout, componentes, impressão
```

## Tecnologia

React + Vite, sem framework de UI, sem biblioteca de gráficos e sem biblioteca de
PDF — apenas `react`, `react-dom` e `react-router-dom` em runtime. Gráficos são
SVG escritos à mão; o "Baixar PDF" usa a impressão do navegador com folha de
estilo A4 dedicada. Menos dependências, menos coisa quebrando.

As rotas e a busca são carregadas sob demanda, então a primeira tela baixa cerca
de **63 KB** (gzip) em vez do acervo inteiro; aulas, casos e KPIs entram conforme
você navega.

---

# Custos & Preço

**Quanto custa produzir e por quanto vender.** Você cadastra como compra — 25 kg
de farinha por R$ 105 — e o app calcula quanto vale cada grama. Na ficha técnica
você diz o que entra no lote e quanto ele rende; o custo por unidade, o preço
sugerido e o lucro aparecem sozinhos, e se atualizam sempre que um insumo muda de
preço.

Serve para qualquer negócio que produza ou revenda: padaria, lanchonete,
restaurante, confeitaria, loja de material de construção, autônomo ou
especialista. Cada negócio é uma aba separada, com insumos, equipe, custos fixos
e fichas próprias.

## O que ele calcula

| Módulo | O que faz |
| --- | --- |
| **Insumos** | Preço de compra → custo por g/ml/un, com perda tratada como rendimento |
| **Mão de obra** | Valor por hora, ou salário + encargos ÷ horas do mês |
| **Máquinas e energia** | Potência × preço do kWh + manutenção = custo por hora de uso |
| **Custos fixos** | Aluguel, contador, internet — rateados por hora, por unidade ou por percentual |
| **Fichas técnicas** | Insumos, embalagem, mão de obra, máquinas, custos avulsos e **sub-receitas** |
| **Precificação** | Preço **por dentro**, com imposto, cartão e comissão de aplicativo |
| **Comparar** | Todos os produtos lado a lado: custo, margem, markup e **lucro por hora** |
| **Histórico** | Variação de preço de cada insumo e cálculos datados por produto |
| **Modelos** | 5 segmentos prontos com dados de exemplo, editáveis |

## As duas contas que costumam sair erradas

**Margem por fora.** Somar 40% sobre o custo (`custo × 1,40`) não entrega 40% de
margem: imposto e taxa de cartão saem do preço, não do custo. A conta certa é
`preço = custo ÷ (1 − (margem% + taxas%) ÷ 100)`. No pão francês do modelo, o
caminho errado devolve 20,1% de margem onde se esperava 40%.

**Tempo de espera cobrado como trabalho.** As 5 horas de fermentação antes do
forno ocupam o dia, mas não consomem mão de obra. A ficha separa tempo ativo —
que paga gente e puxa o rateio do custo fixo — do tempo de espera, que entra só
no ciclo de produção.

## Verificação

`npm run verificar` roda `scripts/verificar-custos.mjs`: 40 checagens sobre o
motor de cálculo, sem framework de teste. Ele confere a fornada de pão francês
número a número (R$ 120,66 o lote, R$ 0,4022 por pão), as três formas de rateio,
o preço por dentro, o ponto de equilíbrio, a guarda contra receita circular e a
recusa de converter unidades de famílias diferentes.

## Estrutura

```
custos/index.html   Entrada do site
src-custos/
  components/       Layout, campos de formulário, indicadores
  content/modelos/  Padaria, lanchonete, confeitaria, construção, autônomo
  lib/              custos.js (motor), unidades.js, dados.js, storage.js
  pages/            Uma página por rota
  styles/           Marca própria sobre os tokens do Growth OS
```

O motor (`src-custos/lib/custos.js`) é feito de funções puras que não conhecem
React nem `localStorage` — é o que permite verificá-lo por fora, direto no Node.
Seguindo a convenção do Growth OS, elas devolvem `null` quando falta dado, em vez
de `NaN`, para a interface mostrar “—” sem tratar caso a caso.

## Seus dados

Como no Growth OS: nada sai do navegador. Tudo fica em `localStorage` sob o
prefixo `custos:`, e a tela **Meus dados** exporta e importa um backup em JSON,
além de gerar CSVs de cadastros e fichas que abrem direto no Excel.
