# Grade Fácil

> Montagem de grades horárias universitárias entre cursos e campi — com detecção de choques, equivalências auditadas e sincronização automática de ofertas.

**Grade Fácil** é uma aplicação web full-stack que resolve um problema real dos estudantes dos campi de Cuiabá e Várzea Grande: montar uma grade horária combinando matérias do próprio curso **e de outros cursos**, sem conflitos. A oferta acadêmica é coletada automaticamente da fonte oficial, indexada no PostgreSQL e exposta por uma API com busca filtrada; o cliente renderiza uma grade semanal interativa que mostra exatamente onde cada matéria ocupa a semana — e destaca visualmente qualquer choque.

## Telas

**Busca e grade horária** — filtros combinados à esquerda; resultados em cards; a grade destaca choques em vermelho:

![Tela principal](docs/screenshots/tela-principal.png)

**Acesso administrativo** — o painel exige um token Bearer, colado a cada sessão:

![Entrada com token](docs/screenshots/entrada-token.png)

**01 · Equivalências (admin)** — tabela paginada com busca multicolunar; criação por comboboxes com filtros em cascata (campus → curso → estrutura):

![Equivalências](docs/screenshots/admin-equivalencias.png)

**02 · Tokens (admin)** — geração apelidada, hierarquia de revogação e histórico imutável abaixo:

![Tokens](docs/screenshots/admin-tokens.png)

**03 · Histórico de operações (admin)** — auditoria append-only, protegida por trigger no banco:

![Histórico](docs/screenshots/admin-historico.png)

**04 · Visão do moderador** — mesmo painel, restrito a equivalências; gestão de tokens é exclusiva do admin:

![Moderador](docs/screenshots/moderador-tokens.png)

## Funcionalidades

- **Grade horária interativa** — cada disciplina vira um bloco que ocupa o intervalo real de aulas (row-span por duração), não apenas slots fixos; sobreposições entre disciplinas são detectadas automaticamente e destacadas em vermelho, mostrando as disciplinas envolvidas.
- **Busca avançada** — filtros combinados por período letivo, campus, curso (combobox com busca), estrutura curricular (seleção automática da mais recente), professor, nome da matéria, faixas de vagas ofertadas/restantes e janelas de horário (white/blacklist com modo estrito).
- **Equivalências transparentes** — quando habilitado na busca, o aluno vê a matéria original **e** suas equivalentes de outros cursos lado a lado; nada é escondido "por baixo dos panos".
- **Governança de dados** — painel administrativo protegido por tokens Bearer com dois níveis de privilégio (admin/moderador), geração de tokens apelidados exibidos uma única vez, revogação com regras de hierarquia e **histórico imutável** de todas as operações.
- **Sincronização automática** — scheduler cron atualiza a base diariamente e pré-calcula listas derivadas (campi, cursos, estruturas) em cache no banco.

## Stack

| Camada | Tecnologias |
|---|---|
| **Client** | React 19, React Router 7 (framework/Vite), TypeScript, TailwindCSS v4, shadcn/ui + Radix UI, react-hook-form + zod, TanStack Query |
| **Server** | Node.js, Fastify 5, fastify-type-provider-zod, Prisma ORM, PostgreSQL, node-cron |
| **Shared** | Pacote interno `shared` com schemas zod consumidos por client e server |
| **Infra** | Docker Compose (PostgreSQL), npm workspaces |

## Arquitetura

![Diagrama de arquitetura](docs/arquitetura.png)

**Monorepo npm** com três workspaces. O pacote `shared` centraliza os schemas zod (`searchParamsSchema`, resposta tipada, payloads administrativos) e é compilado para `dist/`, servindo como **contrato único** entre as camadas: o mesmo schema valida query strings no Fastify (`fastify-type-provider-zod`) e formulários no React (`zodResolver`), eliminando divergência de tipos entre front e back. Um scheduler `node-cron` no servidor coleta as ofertas da fonte oficial e mantém o PostgreSQL atualizado.

## Decisões de arquitetura e design

### Contrato único de validação (shared + zod)
Um só schema define entrada/saída nos dois lados. Variantes derivadas resolvem diferenças de transporte: `searchParamsSchemaBack` estende o schema base convertendo enums de string em booleanos e coerção numérica para query strings — sem duplicar regras.

### Autenticação stateless por tokens hasheados — e seus trade-offs
Sem sistema de login completo, optei por **tokens Bearer opacos**: gerados com `crypto.randomBytes(32)` (entropia alta), armazenados **apenas como SHA-256** no banco (nunca plaintext) e mantidos **somente em memória no cliente** — nada em localStorage/sessionStorage, então um token vazado morre com a aba. O plaintext é retornado **uma única vez** na criação. Regras de hierarquia ficam no servidor: moderadores são revogáveis por qualquer admin; admins só pelo criador; o admin semeado via `.env` é irrevogável.

**Por que esse modelo e não sessões/JWT?** As alternativas foram avaliadas contra o requisito real — *poucos operadores confiáveis (secretaria/coordenação), zero cadastro de usuários finais, auditoria com autoria*:

| Opção | Por que não |
|---|---|
| Login/sessão tradicional | Exigiria modelo de usuários, hash de senha, recuperação de conta e logout server-side — infraestrutura desproporcional para um punhado de operadores. |
| JWT stateless | Revogação imediata é o requisito central; JWT exige allowlist/denylist no servidor, virando sessão com passos extras. |
| Token em localStorage | Sobrevive ao fechamento da aba e é alvo clássico de XSS; aqui o token some ao recarregar. |

**Trade-offs assumidos** (e mitigados): a sessão não sobrevive ao refresh — aceitável num painel administrativo de uso pontual; tokens não expiram sozinhos — compensado pela revogação instantânea e pelo apelido único que rastreia cada token no histórico imutável (`Operacao.autorApelido`); quem tem o token tem acesso pleno ao seu nível — por isso ele nunca toca disco no cliente, nunca aparece em log e é exibido uma única vez na geração. Para o contexto (operadores internos, dado público acadêmico, necessidade de trilha de auditoria), foi o ponto de equilíbrio entre segurança, simplicidade e rastreabilidade.

### Imutabilidade garantida no banco, não na aplicação
O histórico de auditoria (`Operacao`) é protegido por **trigger PL/pgSQL** que bloqueia `UPDATE` e `DELETE`:

```sql
CREATE TRIGGER operacao_immutable
BEFORE UPDATE OR DELETE ON "Operacao"
FOR EACH ROW EXECUTE FUNCTION prevent_operacao_mutation();
```

Nem um bug no ORM nem acesso direto ao banco alteram o passado — cada operação grava ação, detalhes em JSONB, autor e data **na mesma transação** da mudança que originou.

### Escrita atômica com auditoria
Toda mutação relevante (criar/remover equivalência, gerar/revogar token) acontece dentro de `prisma.$transaction`: se a gravação da auditoria falha, a operação de negócio também falha. Violações de unicidade são traduzidas para respostas HTTP semânticas (409).

### Performance: cache pré-calculado pelo scheduler
Listas de campi/cursos/estruturas alimentam comboboxes a cada busca. Em vez de recalcular `DISTINCT` sobre tabelas grandes a cada request, o **scheduler recalcula ao fim de cada sincronização** e grava em tabela de cache minúscula (`OpcoesCache`, 3 linhas JSONB). A leitura vira PK lookup; fallback recalcula sozinho se o cache estiver vazio. Buscas filtradas (campus → cursos → estruturas em cascata) usam queries parametrizadas pontuais.

### Grade horária por segmentos (algoritmo)
A grade semanal é discretizada em slots de 30 minutos (`SLOTS_PER_DAY = 36`). Cada horário de aula vira um intervalo `[start, end)` com *clamp* nas bordas; um mapa de cobertura `dia × slot → instâncias` permite renderizar **segmentos**: células vazias, blocos com row-span para aulas contíguas e segmentos vermelhos de choque apenas onde duas disciplinas realmente se sobrepõem — inclusive parcialmente (ex.: 09:30–11:30 vs 10:00–11:00 gera três segmentos).

### UX deliberada
Animações de entrada/saída nos blocos da grade implementadas com detecção de remoção **durante o render** (render-phase state, sem `useEffect`), eliminando flicker entre unmount e animação de saída; textos com overflow rolam no hover após 1s (container CSS puro); filtros em cascata evitam estados órfãos.

## Como rodar

**Pré-requisitos:** Node.js 20+, Docker. Funciona em Linux, macOS e Windows (PowerShell/cmd).

```bash
# 1. Instala dependências, sobe o banco, aplica migrações e valida tipos
npm run setup

# 2. Subir tudo (API + web) em um único terminal,
#    com logs prefixados por processo: [server] [client]
npm run dev

# Client: http://localhost:5173  ·  API: http://localhost:3000
```

No primeiro boot com o banco vazio, o scheduler coleta automaticamente as ofertas dos últimos períodos — a aplicação já fica populada.

Comandos úteis:

| Comando | Descrição |
|---|---|
| `npm run dev` | Sobe server + client (build incremental do `shared` antes) |
| `npm run dev:all` | Como `dev`, mas também observa `shared` em watch — use ao editar os schemas |
| `npm run dev:server` / `dev:client` | Sobe apenas um dos lados |
| `npm run db:up` / `db:down` | Sobe/derruba o PostgreSQL (Docker) |
| `npm run db:migrate` | Aplica migrações Prisma |
| `npm run typecheck` | Typecheck dos três workspaces |

O pacote `shared` não roda em watch por padrão: ele é compilado de forma **incremental** no início do `dev` (recompila apenas se os schemas mudaram). Quem consome os tipos é o `dist/` compilado.

Variáveis de ambiente: `.env.example` em `server/` e `client/` são copiados automaticamente pelo `setup`. Gere seu próprio token admin com `openssl rand -base64 32` antes de subir em produção. O servidor usa `LOG_LEVEL=warn` por padrão para manter o terminal legível — aumente para `info`/`debug` quando precisar observar as requisições.

## API

| Endpoint | Acesso | Descrição |
|---|---|---|
| `GET /` | público | Busca paginada de instâncias com todos os filtros |
| `GET /periodos` | público | Períodos letivos disponíveis |
| `GET /opcoes` | público | Campi/cursos/estruturas (cache pré-calculado; cascata via query params) |
| `GET /materias` | mod/admin | Matérias com filtro de campus/estrutura/curso |
| `GET /equivalencias` | mod/admin | Lista paginada com busca multicolunar |
| `POST /equivalencias` | mod/admin | Cria equivalência direcional (base → equivalente) |
| `DELETE /equivalencias/:base/:equivalente` | mod/admin | Remove (hard delete) |
| `GET /tokens` · `POST /tokens` · `DELETE /tokens/:id` | admin | Gestão de tokens (apelido único, hierarquia, revogação) |
| `GET /operacoes` | admin | Auditoria imutável com busca multicolunar e paginação |

Autenticação via header `Authorization: Bearer <token>`.

## Estrutura do projeto

```
├── client/          # React Router 7 (Vite) — rotas, componentes, formulários
├── server/
│   ├── prisma/      # Schema, migrações (inclui trigger de imutabilidade)
│   └── src/
│       ├── controller/   # Rotas Fastify com validação zod
│       ├── service/      # Regras de negócio, scraping, opções, auditoria
│       ├── plugins/      # Auth Bearer (hash SHA-256) e guards de role
│       └── util/         # Env validada, seed do admin, períodos
└── shared/          # Schemas zod — contrato client ↔ server
```

## Roadmap

- [ ] Sugestões de equivalências por alunos com fila de moderação
- [ ] Exportação da grade (imagem/PDF) e compartilhamento por link
- [ ] Detecção de choques entre salas e indicação de turmas alternativas
- [ ] CI (GitHub Actions) com typecheck e migrações em banco efêmero

---

## Padrões de desenvolvimento

> O código será escrito em inglês, exceto pela **documentação**, **dados armazenados** e por **mensagens ou informações para o usuário**.

### GitHub

#### Nomenclaturas
- Os nomes das branches devem seguir o padrão `<tag>/<kebab-case>`;
- Os commits devem seguir o padrão `<tag>(<escopo>): <mensagem>`.

#### Tags

| Tipo       | Descrição                                      | Exemplo de Uso                                    |
| :--------- | :--------------------------------------------- | :------------------------------------------------ |
| **`feat`** | Nova funcionalidade                            | Adicionar um botão, uma nova rota de API.         |
| **`fix`**  | Correção de bug                                | Consertar um cálculo errado, um crash.            |
| `docs`     | Mudanças apenas na documentação                | Atualizar o `README.md`, adicionar comentários.   |
| `style`    | Formatação de código (não afeta a lógica)      | Rodar o Prettier, ajustar espaçamentos.           |
| `refactor` | Melhoria na estrutura do código                | Extrair uma função, renomear variáveis.           |
| `perf`     | Melhoria de performance                        | Otimizar um loop, adicionar cache.                |
| `test`     | Adição ou correção de testes                   | Criar um teste de unidade.                        |
| `build`    | Mudanças no sistema de build ou dependências   | `npm install`, configurar Webpack.                |
| `ci`       | Mudanças na Integração Contínua                | Ajustar um workflow do GitHub Actions.            |
| `chore`    | Tarefas de manutenção                          | Atualizar `.gitignore`, remover arquivos inúteis. |
| `revert`   | Reversão de um commit                          | Usar o comando `git revert`.                      |

### Código

| Elemento                      | Padrão de Nomenclatura | Exemplo                               |
| :---------------------------- | :--------------------- | :------------------------------------ |
| Variável / Função             | `camelCase`            | `userName`, `calculateTotal()`        |
| Constante Global              | `UPPER_SNAKE_CASE`     | `MAX_RETRIES`, `API_KEY`              |
| Classe / Interface / Tipo     | `PascalCase`           | `UserService`                         |
| Arquivo / Pasta               | `kebab-case`           | `user-service.ts`, `/auth-routes`     |
| Tabela / Coluna (SQL)         | `snake_case`           | `order_details`, `created_at`         |
| Endpoint de API               | kebab-case (plural)    | `/users`, `/order-items`              |
