import { useEffect, useMemo, useState } from "react"
import axios from "axios"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { envConstants } from "envParser"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "~/components/ui/command"
import { cn, formatCurso } from "~/lib/utils"
import { ScrollOnHover } from "~/components/ScrollOnHover"
import { useOpcoes } from "~/components/form/searchForm"
import { PaginationBar } from "~/components/PaginationBar"
import { Link } from "react-router"
import { ArrowLeft, Check, ChevronsUpDown, KeyRound, Plus, Trash2 } from "lucide-react"

type Materia = { id: number; nome: string; codigo: string; cursoCodigo: string }
type Equivalencia = {
  materiaBaseId: number
  materiaEquivalenteId: number
  materiaBase: Materia
  materiaEquivalente: Materia
}
type Token = { id: number; apelido: string; role: string; ativo: boolean; criadoEm: string }
type Operacao = { id: number; acao: string; detalhe: unknown; autorApelido: string; criadoEm: string }

function api(token: string) {
  return axios.create({
    baseURL: envConstants.VITE_SERVER_URL,
    headers: { Authorization: `Bearer ${token}` },
  })
}

export default function Admin() {
  const [token, setToken] = useState<string | null>(null)
  const [tokenInput, setTokenInput] = useState("")
  const [erro, setErro] = useState("")

  const entrar = async () => {
    setErro("")
    try {
      await api(tokenInput).get("/equivalencias")
      setToken(tokenInput)
    } catch {
      setErro("Token inválido ou revogado.")
    }
  }

  if (!token) {
    return (
      <div className="h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><KeyRound className="size-5" /> Acesso administrativo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              type="password"
              placeholder="Cole seu token..."
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && entrar()}
            />
            {erro && <p className="text-sm text-red-500">{erro}</p>}
            <Button className="w-full" onClick={entrar}>Entrar</Button>
            <p className="text-xs text-muted-foreground">O token fica apenas em memória e é descartado ao recarregar a página.</p>
            <Button asChild variant="ghost" className="w-full">
              <Link to="/"><ArrowLeft /> Voltar</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <AdminPanel token={token} />
}

function AdminPanel({ token }: { token: string }) {
  const client = api(token)
  const queryClient = useQueryClient()

  const [baseId, setBaseId] = useState<string>("")
  const [equivalenteId, setEquivalenteId] = useState<string>("")
  const [msg, setMsg] = useState("")

  type Filtros = { campus: string; estrutura: string; cursoCodigo: string }
  const [baseFiltros, setBaseFiltros] = useState<Filtros>({ campus: "AMBOS", estrutura: "", cursoCodigo: "" })
  const [eqFiltros, setEqFiltros] = useState<Filtros>({ campus: "AMBOS", estrutura: "", cursoCodigo: "" })

  const isAdmin = useQuery({
    queryKey: ["admin_check", token],
    queryFn: async () => {
      try { await client.get("/tokens"); return true } catch { return false }
    },
  })

  const [busca, setBusca] = useState("")
  const [buscaDebounced, setBuscaDebounced] = useState("")
  const [pagina, setPagina] = useState(0)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    const t = setTimeout(() => {
      setBuscaDebounced(busca)
      setPagina(0)
    }, 300)
    return () => clearTimeout(t)
  }, [busca])

  const equivalencias = useQuery({
    queryKey: ["equivalencias", token, buscaDebounced, pagina, pageSize],
    queryFn: async () => (await client.get("/equivalencias", {
      params: { q: buscaDebounced || undefined, page: pagina, pageSize }
    })).data as { result: Equivalencia[]; page: number; pageSize: number; count: number },
  })

  const materiasQuery = (filtros: Filtros) => useQuery({
    queryKey: ["materias_admin", token, filtros],
    queryFn: async () => (await client.get<Materia[]>("/materias", { params: filtros })).data,
  })

  const materiasBase = materiasQuery(baseFiltros)
  const materiasEq = materiasQuery(eqFiltros)

  const tokens = useQuery({
    queryKey: ["tokens", token],
    queryFn: async () => (await client.get<Token[]>("/tokens")).data,
    enabled: isAdmin.data === true,
  })

  const [buscaOp, setBuscaOp] = useState("")
  const [buscaOpDebounced, setBuscaOpDebounced] = useState("")
  const [paginaOp, setPaginaOp] = useState(0)
  const [pageSizeOp, setPageSizeOp] = useState(10)

  useEffect(() => {
    const t = setTimeout(() => {
      setBuscaOpDebounced(buscaOp)
      setPaginaOp(0)
    }, 300)
    return () => clearTimeout(t)
  }, [buscaOp])

  const operacoes = useQuery({
    queryKey: ["operacoes", token, buscaOpDebounced, paginaOp, pageSizeOp],
    queryFn: async () => (await client.get("/operacoes", {
      params: { q: buscaOpDebounced || undefined, page: paginaOp, pageSize: pageSizeOp }
    })).data as { result: Operacao[]; count: number },
    enabled: isAdmin.data === true,
  })

  const criarEquivalencia = async () => {
    setMsg("")
    if (!baseId || !equivalenteId) return setMsg("Selecione base e equivalente.")
    try {
      await client.post("/equivalencias", { materiaBaseId: Number(baseId), materiaEquivalenteId: Number(equivalenteId) })
      setMsg("Equivalência criada.")
      setBaseId(""); setEquivalenteId("")
      queryClient.invalidateQueries({ queryKey: ["equivalencias", token] })
      queryClient.invalidateQueries({ queryKey: ["operacoes", token] })
    } catch (e: any) {
      setMsg(e.response?.data?.message ?? "Erro ao criar equivalência.")
    }
  }

  const removerEquivalencia = useMutation({
    mutationFn: async (eq: Equivalencia) =>
      client.delete(`/equivalencias/${eq.materiaBaseId}/${eq.materiaEquivalenteId}`),
    onSuccess: () => {
      setMsg("")
      queryClient.invalidateQueries({ queryKey: ["equivalencias", token] })
      queryClient.invalidateQueries({ queryKey: ["operacoes", token] })
    },
    onError: (e: any) => {
      setMsg(e.response?.data?.message ?? "Erro ao remover equivalência.")
    },
  })

  const [apelido, setApelido] = useState("")
  const [role, setRole] = useState<"ADMIN" | "MODERATOR">("MODERATOR")
  const [novoToken, setNovoToken] = useState("")
  const [tokenMsg, setTokenMsg] = useState("")

  const gerarToken = useMutation({
    mutationFn: async () => {
      const res = await client.post("/tokens", { apelido, role })
      return res.data as { token: string }
    },
    onSuccess: (data: { token: string }) => {
      setNovoToken(data.token)
      setApelido("")
      setTokenMsg("")
      queryClient.invalidateQueries({ queryKey: ["tokens", token] })
      queryClient.invalidateQueries({ queryKey: ["operacoes", token] })
    },
    onError: (e: any) => {
      setNovoToken("")
      setTokenMsg(e.response?.data?.message ?? "Erro ao gerar token.")
    },
  })

  const revogarToken = useMutation({
    mutationFn: async (id: number) => client.delete(`/tokens/${id}`),
    onSuccess: () => {
      setTokenMsg("")
      queryClient.invalidateQueries({ queryKey: ["tokens", token] })
      queryClient.invalidateQueries({ queryKey: ["operacoes", token] })
    },
    onError: (e: any) => {
      setTokenMsg(e.response?.data?.message ?? "Erro ao revogar token.")
    },
  })

  return (
    <div className="h-screen overflow-y-scroll p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft /> Voltar</Link></Button>
        <h1 className="text-xl font-bold">Painel administrativo</h1>
        <span className="text-sm text-muted-foreground ml-auto">
          {isAdmin.data ? "Administrador" : "Moderador"}
        </span>
      </div>

      {msg && <p className="text-sm text-muted-foreground">{msg}</p>}

      <Card>
        <CardHeader><CardTitle>Equivalências</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-end gap-2">
            <MateriaSelector
              label="Matéria base (original do curso)"
              materias={materiasBase}
              value={baseId}
              onChange={setBaseId}
              filtros={baseFiltros}
              onFiltrosChange={setBaseFiltros}
            />
            <MateriaSelector
              label="Matéria equivalente (de fora)"
              materias={materiasEq}
              value={equivalenteId}
              onChange={setEquivalenteId}
              filtros={eqFiltros}
              onFiltrosChange={setEqFiltros}
            />
            <Button onClick={criarEquivalencia}><Plus /> Criar</Button>
          </div>

          <div className="space-y-2">
            <Input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por código, nome ou curso (base ou equivalente)..."
            />

            <div className="overflow-x-auto rounded-md border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Código</th>
                    <th className="px-3 py-2 font-medium">Matéria base</th>
                    <th className="px-3 py-2 font-medium">Curso</th>
                    <th className="px-3 py-2 font-medium"></th>
                    <th className="px-3 py-2 font-medium">Código</th>
                    <th className="px-3 py-2 font-medium">Matéria equivalente</th>
                    <th className="px-3 py-2 font-medium">Curso</th>
                    <th className="px-3 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {(equivalencias.data?.result ?? []).map((eq) => (
                    <tr key={`${eq.materiaBaseId}-${eq.materiaEquivalenteId}`} className="hover:bg-muted/30">
                      <td className="px-3 py-2 font-mono text-xs">{eq.materiaBase.codigo}</td>
                      <td className="px-3 py-2">{formatCurso(eq.materiaBase)}</td>
                      <td className="px-3 py-2 text-muted-foreground">{eq.materiaBase.cursoCodigo}</td>
                      <td className="px-3 py-2 text-center text-muted-foreground">→</td>
                      <td className="px-3 py-2 font-mono text-xs">{eq.materiaEquivalente.codigo}</td>
                      <td className="px-3 py-2">{formatCurso(eq.materiaEquivalente)}</td>
                      <td className="px-3 py-2 text-muted-foreground">{eq.materiaEquivalente.cursoCodigo}</td>
                      <td className="px-3 py-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={removerEquivalencia.isPending}
                          onClick={() => removerEquivalencia.mutate(eq)}
                        >
                          <Trash2 className="text-red-500" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {equivalencias.data?.result.length === 0 && (
                <p className="px-3 py-6 text-sm text-muted-foreground text-center">
                  {busca ? "Nenhuma equivalência encontrada para a busca." : "Nenhuma equivalência registrada."}
                </p>
              )}
            </div>

            <PaginationBar
              page={pagina}
              pageSize={pageSize}
              hasNext={pagina * pageSize + (equivalencias.data?.result.length ?? 0) < (equivalencias.data?.count ?? 0)}
              onPageChange={setPagina}
              onPageSizeChange={(s) => { setPageSize(s); setPagina(0) }}
            />
          </div>
        </CardContent>
      </Card>

      {isAdmin.data === true && (
        <>
          <Card>
            <CardHeader><CardTitle>Tokens</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-end gap-2">
                <div className="w-64 space-y-1">
                  <p className="text-sm font-medium">Apelido</p>
                  <Input value={apelido} onChange={(e) => setApelido(e.target.value)} placeholder="ex: maria.secretaria" />
                </div>
                <div className="w-48 space-y-1">
                  <p className="text-sm font-medium">Role</p>
                  <Select value={role} onValueChange={(v) => setRole(v as "ADMIN" | "MODERATOR")}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MODERATOR">Moderador</SelectItem>
                      <SelectItem value="ADMIN">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={() => gerarToken.mutate()} disabled={!apelido || gerarToken.isPending}><KeyRound /> Gerar token</Button>
              </div>

              {tokenMsg && <p className="text-sm text-red-500">{tokenMsg}</p>}

              {novoToken && (
                <div className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm space-y-1">
                  <p className="font-medium">Copie o token agora — ele não será exibido novamente:</p>
                  <code className="break-all select-all">{novoToken}</code>
                </div>
              )}

              <div className="divide-y rounded-md border">
                {(tokens.data ?? []).map((t) => (
                  <div key={t.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                    <span className="font-medium">{t.apelido}</span>
                    <span className="text-xs rounded-full bg-secondary px-2 py-0.5">{t.role}</span>
                    {!t.ativo && <span className="text-xs text-red-500">revogado</span>}
                    {t.ativo && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="ml-auto"
                        disabled={revogarToken.isPending}
                        onClick={() => revogarToken.mutate(t.id)}
                      >
                        <Trash2 className="text-red-500" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Histórico de operações (imutável)</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <Input
                value={buscaOp}
                onChange={(e) => setBuscaOp(e.target.value)}
                placeholder="Buscar por ação, autor ou detalhe..."
              />

              <div className="overflow-x-auto rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="px-3 py-2 font-medium">Data</th>
                      <th className="px-3 py-2 font-medium">Ação</th>
                      <th className="px-3 py-2 font-medium">Autor</th>
                      <th className="px-3 py-2 font-medium">Detalhe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {(operacoes.data?.result ?? []).map((op) => (
                      <tr key={op.id} className="hover:bg-muted/30 align-top">
                        <td className="px-3 py-2 font-mono text-xs whitespace-nowrap">{new Date(op.criadoEm).toLocaleString()}</td>
                        <td className="px-3 py-2"><span className="rounded-full bg-secondary px-2 py-0.5 text-xs whitespace-nowrap">{op.acao}</span></td>
                        <td className="px-3 py-2 text-muted-foreground">{op.autorApelido}</td>
                        <td className="px-3 py-2"><code className="text-xs text-muted-foreground break-all">{JSON.stringify(op.detalhe)}</code></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {operacoes.data?.result.length === 0 && (
                  <p className="px-3 py-6 text-sm text-muted-foreground text-center">
                    {buscaOp ? "Nenhuma operação encontrada para a busca." : "Nenhuma operação registrada."}
                  </p>
                )}
              </div>

              <PaginationBar
                page={paginaOp}
                pageSize={pageSizeOp}
                hasNext={paginaOp * pageSizeOp + (operacoes.data?.result.length ?? 0) < (operacoes.data?.count ?? 0)}
                onPageChange={setPaginaOp}
                onPageSizeChange={(s) => { setPageSizeOp(s); setPaginaOp(0) }}
              />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

type Filtros = { campus: string; estrutura: string; cursoCodigo: string }
type Opcoes = { campus: string[]; cursos: { codigo: string; nome: string }[]; estruturas: string[] }

function MateriaSelector({ label, materias, value, onChange, filtros, onFiltrosChange }: {
  label: string
  materias: { data?: Materia[]; isLoading: boolean }
  value: string
  onChange: (v: string) => void
  filtros: Filtros
  onFiltrosChange: (f: Filtros) => void
}) {
  const selecionada = (materias.data ?? []).find((m) => String(m.id) === value)
  const { data: opcoesBase } = useOpcoes()

  const fetchOpcoes = async (params: Record<string, string>) =>
    (await axios.get(`${envConstants.VITE_SERVER_URL}/opcoes`, { params })).data as Opcoes

  const cursosPorCampus = useQuery({
    queryKey: ["opcoes_cursos", filtros.campus],
    queryFn: () => fetchOpcoes(filtros.campus !== "AMBOS" ? { campus: filtros.campus } : {}),
    staleTime: Infinity,
    placeholderData: (prev) => prev,
  })

  const estruturasFiltradas = useQuery({
    queryKey: ["opcoes_estruturas", filtros.campus, filtros.cursoCodigo],
    queryFn: () => {
      const params: Record<string, string> = {}
      if (filtros.campus !== "AMBOS") params.campus = filtros.campus
      if (filtros.cursoCodigo) params.cursoCodigo = filtros.cursoCodigo
      return fetchOpcoes(params)
    },
    staleTime: Infinity,
    placeholderData: (prev) => prev,
  })

  const mostrarCursoNoItem = !filtros.cursoCodigo
  const cursoSelecionado = (cursosPorCampus.data?.cursos ?? []).find((c) => c.codigo === filtros.cursoCodigo)

  return (
    <div className="w-96 space-y-2">
      <p className="text-sm font-medium">{label}</p>
      <div className="flex gap-2">
        <Select value={filtros.campus} onValueChange={(v) => onFiltrosChange({ ...filtros, campus: v, cursoCodigo: "", estrutura: "" })}>
          <SelectTrigger className="w-28 shrink-0">
            <SelectValue>
              <ScrollOnHover className="flex-1 min-w-0">{filtros.campus === "AMBOS" ? "Ambos" : filtros.campus}</ScrollOnHover>
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AMBOS">Ambos</SelectItem>
            {(opcoesBase?.campus ?? []).filter((c) => c !== "AMBOS").map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              className={cn("flex-1 min-w-0 justify-between truncate font-normal", !filtros.cursoCodigo && "text-muted-foreground")}
            >
              <span className="truncate min-w-0">
                <ScrollOnHover>
                  {cursoSelecionado ? formatCurso(cursoSelecionado) : "Todos os cursos"}
                </ScrollOnHover>
              </span>
              <ChevronsUpDown className="opacity-50 shrink-0" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
            <Command
              filter={(itemValue, search) => {
                const c = (cursosPorCampus.data?.cursos ?? []).find((x) => x.codigo === itemValue)
                if (!c) return 0
                return `${c.nome} ${c.codigo}`.toLowerCase().includes(search.toLowerCase()) ? 1 : 0
              }}
            >
              <CommandInput placeholder="Buscar curso..." />
              <CommandList>
                <CommandEmpty>Nenhum curso encontrado.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="TODOS"
                    onSelect={() => onFiltrosChange({ ...filtros, cursoCodigo: "", estrutura: "" })}
                  >
                    <span>Todos os cursos</span>
                    <Check className={cn("ml-auto shrink-0", !filtros.cursoCodigo ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                  {(cursosPorCampus.data?.cursos ?? []).map((c) => (
                    <CommandItem
                      key={c.codigo}
                      value={c.codigo}
                      onSelect={() => onFiltrosChange({ ...filtros, cursoCodigo: c.codigo, estrutura: "" })}
                    >
                      <span className="whitespace-normal">{formatCurso(c)}</span>
                      <Check className={cn("ml-auto shrink-0", c.codigo === filtros.cursoCodigo ? "opacity-100" : "opacity-0")} />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              className={cn("flex-1 min-w-0 justify-between truncate font-normal", !value && "text-muted-foreground")}
            >
              <span className="truncate min-w-0">
                <ScrollOnHover>
                  {selecionada ? `${selecionada.codigo} - ${selecionada.nome}` : "Selecione a matéria..."}
                </ScrollOnHover>
              </span>
              <ChevronsUpDown className="opacity-50 shrink-0" />
            </Button>
          </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
          <Command
            filter={(itemValue, search) => {
              const m = (materias.data ?? []).find((x) => String(x.id) === itemValue)
              if (!m) return 0
              return `${m.nome} ${m.codigo}`.toLowerCase().includes(search.toLowerCase()) ? 1 : 0
            }}
          >
            <CommandInput placeholder="Buscar matéria..." />
            <CommandList>
              <CommandEmpty>Nenhuma matéria encontrada.</CommandEmpty>
              <CommandGroup>
                {(materias.data ?? []).map((m) => (
                  <CommandItem key={m.id} value={String(m.id)} onSelect={() => onChange(String(m.id))}>
                    <span className="whitespace-normal">{m.codigo} - {m.nome}{mostrarCursoNoItem ? ` (${m.cursoCodigo})` : ""}</span>
                    <Check className={cn("ml-auto shrink-0", String(m.id) === value ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <Select value={filtros.estrutura || "TODAS"} onValueChange={(v) => onFiltrosChange({ ...filtros, estrutura: v === "TODAS" ? "" : v })}>
        <SelectTrigger className="w-24 shrink-0">
          <SelectValue>
            <ScrollOnHover className="flex-1 min-w-0">{filtros.estrutura || "Todas"}</ScrollOnHover>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="TODAS">Todas</SelectItem>
          {(estruturasFiltradas.data?.estruturas ?? []).map((e) => (
            <SelectItem key={e} value={e}>{e}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      </div>
    </div>
  )
}
