# Custos & Preço

**Quanto custa produzir e por quanto vender.** Você cadastra como compra — 25 kg de
farinha por R$ 105 — e o app calcula quanto vale cada grama. Na ficha técnica você diz
o que entra no lote e quanto ele rende; o custo por unidade, o preço sugerido e o lucro
aparecem sozinhos, e se atualizam sempre que um insumo muda de preço.

Serve para qualquer negócio que produza ou revenda: padaria, lanchonete, restaurante,
confeitaria, loja de material de construção, autônomo ou especialista. Cada negócio é
separado, com insumos, equipe, custos fixos e fichas próprios — e pode ser
compartilhado por convite com sócio, gerente ou contador.

Os dados ficam na conta, não no navegador: entram iguais em qualquer aparelho.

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
| **Equipe** | Convite por e-mail, com papéis de dono, editor e leitor |
| **Modelos** | 5 segmentos prontos com dados de exemplo, editáveis |

## As duas contas que costumam sair erradas

**Margem por fora.** Somar 40% sobre o custo (`custo × 1,40`) não entrega 40% de
margem: imposto e taxa de cartão saem do preço, não do custo. A conta certa é
`preço = custo ÷ (1 − (margem% + taxas%) ÷ 100)`. No pão francês do modelo, o caminho
errado devolve 20,1% de margem onde se esperava 40%.

**Tempo de espera cobrado como trabalho.** As 5 horas de fermentação antes do forno
ocupam o dia, mas não consomem mão de obra. A ficha separa tempo ativo — que paga gente
e puxa o rateio do custo fixo — do tempo de espera, que entra só no ciclo de produção.

A tela **Como a conta é feita** explica cada fórmula com exemplo numérico.

## Como funciona por dentro

Site estático (React + Vite) falando direto com o **Supabase**. Não há servidor
próprio; a única coisa que roda no servidor é uma Edge Function, e só porque convidar
alguém exige a chave de serviço, que jamais pode ir para o navegador.

Quem protege os dados é o **RLS do Postgres**, não o JavaScript: a chave `anon` é
pública por desenho, e cada linha das tabelas só aparece para quem é membro do negócio
dela. As políticas estão em `supabase/migrations/0002_rls.sql`.

O motor de cálculo (`src/lib/custos.js`) é feito de funções puras que não conhecem
React nem banco — é o que permite verificá-lo por fora, direto no Node. Seguindo a
convenção da casa, elas devolvem `null` quando falta dado, em vez de `NaN`, para a
interface mostrar “—” sem tratar caso a caso.

```
index.html
supabase/
  migrations/0001_esquema.sql    tabelas, gatilhos e criar_negocio()
  migrations/0002_rls.sql        funções de acesso, políticas e tempo real
  functions/convidar/index.ts    a única peça de servidor
src/
  lib/
    custos.js unidades.js numero.js   o motor, sem dependência de UI
    supabase.js auth.jsx              cliente e sessão
    api.js                            traduz snake_case ↔ camelCase
    dados.jsx                         estado do app, gravação e tempo real
  components/  pages/  content/modelos/  styles/
scripts/verificar-custos.mjs      40 checagens do motor
```

### Gravação

A tela responde na hora e a gravação sai depois, agrupada por linha ~600 ms após a
última tecla — sem isso, escrever “Farinha de trigo” mandaria dezessete gravações. O
cabeçalho mostra `salvando…` / `salvo` / `não salvou`, e alterações de colegas chegam
por tempo real sem recarregar a página.

## Instalação do zero

Requer Node 18 ou superior.

### 1. Projeto no Supabase

Crie um projeto em [supabase.com](https://supabase.com). Em **Project Settings → API**,
anote a **URL** e a chave **anon public**.

### 2. Banco

Em **SQL Editor**, rode os dois arquivos na ordem:

1. `supabase/migrations/0001_esquema.sql`
2. `supabase/migrations/0002_rls.sql`

Com o Supabase CLI, `supabase db push` faz o mesmo.

### 3. Cadastro fechado e primeira conta

Em **Authentication → Providers → Email**, desligue **Allow new users to sign up**: a
partir daí só entra quem for convidado.

Como ninguém pode se cadastrar sozinho, a **primeira conta** precisa ser criada à mão
em **Authentication → Users → Add user** (marque “Auto Confirm User”). Ela vira dona do
primeiro negócio que criar, e daí em diante convida o resto pela tela de Equipe.

### 4. Edge Function

```bash
supabase functions deploy convidar
```

Ela usa `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY`, que o
Supabase já injeta — não há segredo para configurar.

### 5. Rodar localmente

```bash
cp .env.example .env      # preencha com a URL e a chave anon
npm install
npm run dev               # http://localhost:5173
```

### 6. Publicar na Vercel

Importe o repositório na Vercel; ela reconhece Vite sozinha. Em **Settings →
Environment Variables**, defina `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
O `vercel.json` já redireciona todas as rotas para o `index.html`, que é o que um app
de página única precisa para poder ser recarregado em qualquer endereço.

Por último, em **Supabase → Authentication → URL Configuration**, ponha a URL do site
em *Site URL* e acrescente `https://SEU-SITE/definir-senha` em *Redirect URLs* — é para
lá que os e-mails de convite e de recuperação levam.

## Papéis

| Papel | Pode |
| --- | --- |
| **Dono** | Tudo, inclusive convidar, mudar papéis e apagar o negócio |
| **Editor** | Cadastrar insumos, montar fichas e definir preços |
| **Leitor** | Ver tudo e exportar, sem alterar nada — serve para o contador |

## Verificação

```bash
npm run verificar   # 40 checagens do motor de cálculo
npm run build
```

`npm run verificar` confere a fornada de pão francês número a número (R$ 120,66 o lote,
R$ 0,4022 por pão), as três formas de rateio, o preço por dentro, o ponto de
equilíbrio, a guarda contra receita circular e a recusa de converter unidades de
famílias diferentes.

As regras de acesso foram testadas em um Postgres 16 com duas contas simuladas: uma
conta não enxerga nem altera os dados da outra; convite vira acesso; editor edita mas
não apaga o negócio; leitor lê e não escreve; e apagar o negócio leva junto tudo o que
estava dentro. Vale repetir esse teste no seu projeto, com dois navegadores — é a
verificação que separa “a tela escondeu o botão” de “o banco recusou”.

## Trazendo dados da versão anterior

A tela **Importar** lê o backup JSON da versão que guardava tudo no navegador e sobe o
conteúdo para a conta, refazendo as referências entre insumos, sub-receitas e fichas.
Se for o mesmo navegador, ela encontra os dados sozinha e oferece a importação.
