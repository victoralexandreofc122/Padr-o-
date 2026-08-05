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
npm run build         # versão de produção em dist/ (dividida por rota)
npm run preview       # serve o build gerado
npm run build:single  # arquivo único em dist-single/growth-os.html
```

Requer Node 18 ou superior.

## Como publicar

O build é 100% estático e usa caminhos relativos (`base: './'`) com roteamento por
hash, então funciona em qualquer hospedagem — inclusive em subpasta — sem
configuração de servidor.

### GitHub Pages

Há um workflow em `.github/workflows/deploy.yml` que publica a cada push na
branch padrão. Antes do primeiro deploy é preciso ativar o Pages uma vez:

**Settings → Pages → Source: GitHub Actions**

Esse passo não pode ser automatizado: criar o site do Pages exige permissão de
administrador do repositório, que o token do Actions não tem (`Resource not
accessible by integration`). Depois de ativado, todo push publica sozinho.

O site fica em `https://<usuário>.github.io/<repositório>/`.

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
