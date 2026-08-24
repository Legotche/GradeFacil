"use client"

import React from 'react';
import { Button } from "~/components/ui/button";
import { Heart, Grid2X2Plus } from "lucide-react";
import { fetchingWrapper } from "~/lib/fetchingWrapper";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "~/components/ui/resizable";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";
import { useState, type Dispatch } from "react";
import { Separator } from "~/components/ui/separator";
import { ClassesGrid } from '~/components/Grid';
import type z from 'zod';
import { SearchForm, type SearchParams } from '~/components/form/searchForm';
import { PaginationBar } from '~/components/PaginationBar';
import { searchResponseSchema } from 'shared';


type SearchResponse = z.infer<typeof searchResponseSchema>

export default function Home() {

  const [favs, setFavs] = useState<SearchResponse['result']>([])
  const [onGrid, setOnGrid] = useState<SearchResponse['result']>([])
  
  // const [range,setRange] = useState()
  const [formData, setFormData] = useState<SearchParams>({})
  const { data, isLoading } = useQuery({
    queryKey: ['cursos_filtrados', formData],
    queryFn: () => fetchingWrapper(formData!),
    enabled: Object.keys(formData).length > 0
  })

  const changePage = (page: number) => setFormData(prev => ({ ...prev, page }))
  const changePageSize = (pageSize: number) => setFormData(prev => ({ ...prev, page: 0, pageSize }))



  return (
    <ResizablePanelGroup direction="horizontal" className="h-screen">
      <ResizablePanel defaultSize={20} minSize={8} maxSize={80} className="p-4"> {/* ----- Barra Lateral Esquerda ----- */}
        <SearchForm setFormData={setFormData} searchParams={formData} />
      </ResizablePanel>
      <ResizableHandle />

      <ResizablePanel defaultSize={85}>                             {/* ----- Barra Lateral Direita ----- */}
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={75} className="p-4">         {/* ----- Parte Superior ----- */}
            <ClassesGrid onGrid={onGrid} setOnGrid={setOnGrid} />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={35} className="p-4 pt-4 flex flex-col">      {/* ----- Parte Inferior ----- */}
            <ClassesCards
              data={data?.result}
              favs={favs}
              setFavs={setFavs}
              isLoading={isLoading}
              onGrid={onGrid}
              setOnGrid={setOnGrid}
            />
            <PaginationBar
              page={formData.page ?? 0}
              pageSize={formData.pageSize ?? 10}
              hasNext={!data || data.result.length > 0}
              onPageChange={changePage}
              onPageSizeChange={changePageSize}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>

    </ResizablePanelGroup>


  );
}

function ClassesCards({ favs, data, isLoading, onGrid, setOnGrid, setFavs }: {
  favs: SearchResponse['result'],
  data?: SearchResponse['result'],
  onGrid: SearchResponse['result'],
  isLoading: boolean
  setFavs: Dispatch<SearchResponse['result']>,
  setOnGrid: Dispatch<SearchResponse['result']>,
}) {
  return (
    <div className="flex-1 min-h-0 w-full grid grid-cols-[repeat(auto-fill,minmax(460px,1fr))] p-4 pb-15 gap-2 overflow-y-scroll">
      {favs.map((fav) => <InstanceCards key={fav.id} favs={favs} instancia={fav} setFavs={setFavs} onGrid={onGrid} setOnGrid={setOnGrid} />)}
      {
        data
          ? [...data]
            .sort((a, b) => {
              const ha = onGrid.some((g) => g.id === a.id) ? 1 : 0
              const hb = onGrid.some((g) => g.id === b.id) ? 1 : 0
              return hb - ha
            })
            .filter((instancia) => {
              return !favs.some((fav) => fav.id === instancia.id)
            })
            .map((instancia) => <InstanceCards favs={favs} instancia={instancia} setFavs={setFavs} key={instancia.id} onGrid={onGrid} setOnGrid={setOnGrid} />)
          : isLoading ? (<p className="text-2xl text-border font-black col-span-3 text-center m-auto">Buscando..</p>) : (<p className="text-2xl text-border font-black col-span-3 text-center m-auto">Busque por algo!</p>)
      }
    </div>
  )
}




function AddToGrid({ instancia, onGrid, setOnGrid }: { instancia: SearchResponse['result'][number], onGrid: SearchResponse['result'], setOnGrid: Dispatch<SearchResponse['result']> }) {
  return (
    onGrid.some((onGridInstance) => onGridInstance.id === instancia.id)
      ? (
        <Button variant={'secondary'} onClick={() => {
          setOnGrid(onGrid.filter((onGridInstance) => onGridInstance.id !== instancia.id))
          // setFavs(favs.filter((onFavsInstance)=>onFavsInstance.id !== instancia.id ))
        }}>
          <Grid2X2Plus />
        </Button>
      )
      : (
        <Button variant={"outline"} onClick={() =>{
          setOnGrid([...onGrid, instancia])
        }}>
          <Grid2X2Plus/>
        </Button>
      )
  )
}

function AddToFavorites({ instancia, favs, setFavs, onGrid, setOnGrid }: { instancia: SearchResponse['result'][number], favs: SearchResponse['result'], setFavs: Dispatch<SearchResponse['result']>, onGrid: SearchResponse['result'], setOnGrid: Dispatch<SearchResponse['result']> }) {
  return (
    favs.some((fav) => fav.id === instancia.id)
      ? (
        <Button variant={'secondary'} onClick={() =>{
          setFavs(favs.filter((fav) => fav.id !== instancia.id))
          setOnGrid(onGrid.filter((g)=> g.id !== instancia.id ))
        }}>
          <Heart />
        </Button>
      )
      : (
        <Button variant={"outline"} onClick={() =>{
          setFavs([...favs, instancia])
        }}>
          <Heart />
        </Button>
      )
  )
}

function InstanceCards({ instancia, favs, setFavs, onGrid, setOnGrid }: { instancia: SearchResponse['result'][number], favs: SearchResponse['result'], setFavs: Dispatch<SearchResponse['result']>, onGrid: SearchResponse['result'], setOnGrid: Dispatch<SearchResponse['result']>, }) {

  const highlighted = onGrid.some((g) => g.id === instancia.id) || favs.some((f) => f.id === instancia.id)

  return <Card key={instancia.id} className={`py-4 w-auto justify-between cursor-grab max-h-60 transition-colors duration-300 animate-in fade-in-0 ${highlighted ? 'bg-accent/30' : ''}`}>

    <CardHeader className="flex flex-row gap-2 items-end">
      <CardTitle className="mr-auto">
        {instancia.materia.nome} - {instancia.turma}
      </CardTitle>
      <AddToFavorites favs={favs} instancia={instancia} setFavs={setFavs} onGrid={onGrid} setOnGrid={setOnGrid} />
      <AddToGrid instancia={instancia} onGrid={onGrid} setOnGrid={setOnGrid} />
    </CardHeader>

    <CardContent className="gap-4 flex flex-col md:flex-row">
      <div className='w-full min-w-0 pt-2'>
        <p className="text-card-foreground text-md truncate">{instancia.professor || "Não informado"}</p>
        <p className="text-card-foreground text-md">Vagas restantes {instancia.vagasRestantes}/{instancia.vagasOfertadas}</p>
      </div>
      <div className={`w-full rounded-md p-2 ${highlighted ? 'bg-accent/10' : ''}`}>
        {instancia.horarios.map((horario) => {
          return <p className="text-md" key={horario.id}>{horario.diaDaSemana} - {horario.inicio} às {horario.fim}</p>
        })}
      </div>
    </CardContent>

    <CardFooter className="text-sm opacity-80 gap-3 justify-center">
      <span>Código {instancia.materia.codigo}</span>
      <Separator orientation='vertical' />
      <span>PPC {instancia.materia.estrutura} </span>
      <Separator orientation='vertical' />
      <span>Ofertada em {instancia.periodo}</span>
    </CardFooter>

  </Card>;
}












