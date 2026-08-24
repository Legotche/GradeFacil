import React from "react"
import type { SearchResponse } from "shared"

const dias = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira']
const horas = ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23']
const minutos = ['00', '30']
const SLOTS_PER_DAY = horas.length * minutos.length

type Props = {
  onGrid?: SearchResponse['result']
  setOnGrid: React.Dispatch<React.SetStateAction<SearchResponse['result']>>
}

function slotIndexOf(inicio: string): number {
  const [hh, mm] = inicio.split(':').map(Number)
  const slot = (hh - 6) * minutos.length + (mm === 30 ? 1 : 0)
  return Math.max(0, Math.min(SLOTS_PER_DAY - 1, slot))
}

function usePrevious<T>(value: T): T | undefined {
  const ref = React.useRef<T | undefined>(value)
  React.useEffect(() => {
    ref.current = value
  }, [value])
  return ref.current
}

export function ClassesGrid({ onGrid }: Props) {

  const [leaving, setLeaving] = React.useState<SearchResponse['result']>([])
  const prevOnGrid = usePrevious(onGrid ?? [])

  const onGridIds = React.useMemo(() => new Set((onGrid ?? []).map((i) => i.id)), [onGrid])

  const removedThisRender = (prevOnGrid ?? []).filter(
    (i) => !onGridIds.has(i.id) && !leaving.some((x) => x.id === i.id)
  )
  if (removedThisRender.length > 0) {
    setLeaving((l) => [...l, ...removedThisRender])
  }

  const clearLeaving = React.useCallback((ids: Set<number>) => {
    setLeaving((l) => l.filter((x) => !ids.has(x.id)))
  }, [])

  const leavingIds = React.useMemo(() => new Set(leaving.map((i) => i.id)), [leaving])
  const merged: SearchResponse['result'] = [...(onGrid ?? []), ...leaving]

  const coverage: Map<string, SearchResponse['result'][number][]> = new Map()

  merged.forEach((inst) => {
    inst.horarios.forEach((horario) => {
      const day = dias.findIndex((d) => d.toLowerCase().includes(horario.diaDaSemana.toLowerCase()))
      if (day < 0) return

      const start = slotIndexOf(horario.inicio)
      let end = slotIndexOf(horario.fim)
      end = Math.min(SLOTS_PER_DAY, Math.max(start + 1, end))

      for (let s = start; s < end; s++) {
        const key = `${day}-${s}`
        const arr = coverage.get(key) ?? []
        arr.push(inst)
        coverage.set(key, arr)
      }
    })
  })

  const cells: React.ReactNode[] = []
  for (let day = 0; day < dias.length; day++) {
    let s = 0
    while (s < SLOTS_PER_DAY) {
      const occ = coverage.get(`${day}-${s}`)
      const occCount = occ?.length ?? 0

      if (occCount === 0) {
        cells.push(
          <div key={`empty-${day}-${s}`} className="border-b border-r border-dashed bg-background" style={{ gridRow: s + 2, gridColumn: day + 2 }} />
        )
        s++
        continue
      }

      const conflict = occCount > 1
      let e = s
      while (e < SLOTS_PER_DAY) {
        const cur = coverage.get(`${day}-${e}`)
        const curCount = cur?.length ?? 0
        const curConflict = curCount > 1
        if (curCount === 0 || curConflict !== conflict) break
        if (!conflict && cur![0] !== occ![0]) break
        e++
      }

      if (conflict) {
        const leavingBlock = occ!.some((i) => leavingIds.has(i.id))
        cells.push(
          <div
            key={`conflict-${day}-${s}`}
            className={`text-sm flex flex-col justify-center gap-0.5 m-1 px-2 py-1 rounded-md bg-red-300 ${leavingBlock ? 'animate-out fade-out-0 zoom-out-95 duration-300' : 'animate-in fade-in-0 zoom-in-95 duration-300'}`}
            style={{ gridRow: `${s + 2} / ${e + 2}`, gridColumn: day + 2 }}
            onAnimationEnd={() => {
              if (leavingBlock) {
                const ids = new Set(occ!.filter((o) => leavingIds.has(o.id)).map((o) => o.id))
                clearLeaving(ids)
              }
            }}
          >
            {occ!.map((i) => (
              <p key={i.id} className="truncate">{i.turma} - {i.materia.nome}</p>
            ))}
          </div>
        )
      } else {
        const inst = occ![0]
        const isLeaving = leavingIds.has(inst.id)
        cells.push(
          <div
            key={`block-${day}-${s}-${inst.id}`}
            className={`text-sm flex flex-col justify-center m-1 p-2 rounded-md bg-accent ${isLeaving ? 'animate-out fade-out-0 zoom-out-95 duration-300' : 'animate-in fade-in-0 zoom-in-95 duration-300'}`}
            style={{ gridRow: `${s + 2} / ${e + 2}`, gridColumn: day + 2 }}
            onAnimationEnd={() => {
              if (isLeaving) clearLeaving(new Set([inst.id]))
            }}
          >
            <p>{inst.turma} - {inst.materia.nome}</p>
          </div>
        )
      }
      s = e
    }
  }

  return (
    <div className="overflow-y-scroll h-full">

      <div
        className="grid gap-0"
        style={{
          gridTemplateRows: `auto repeat(${SLOTS_PER_DAY}, minmax(1.5rem, max-content))`,
          gridTemplateColumns: `3rem repeat(${dias.length}, 1fr)`,
        }}
      >
        <div style={{ gridRow: 1, gridColumn: 1 }}></div>

        {/* Header row*/}
        {dias.map((dia, dayIdx) => (
          <div
            key={`header-${dayIdx}`}
            className="sticky top-0 z-10 font-semibold text-lg text-center py-2 rounded-t-2xl  px-1 bg-secondary"
            style={{ gridRow: 1, gridColumn: dayIdx + 2 }}
          >
            {dia}
          </div>
        ))}

        {/* Side tags column */}
        {horas.map((h, hIdx) => {
          const slotIdx = hIdx * minutos.length
          const timeStr = `${h}:00`
          return (
            <React.Fragment key={hIdx}>

              <div style={{ gridRow: `${slotIdx + 2}`, gridColumn: 1 }}>
                <div className="text-[12px] mr-2 text-center select-none bg-secondary rounded-full -translate-y-1/2 w-fit mx-auto px-2">
                  {timeStr}
                </div>
              </div>

              <div style={{ gridRow: `${slotIdx + 3}`, gridColumn: 1 }}></div>
            </React.Fragment>
          )
        })}

        {/* Data cells */}
        {cells}
      </div>
    </div>
  )
}