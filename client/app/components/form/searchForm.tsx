import { useForm } from "react-hook-form"
import { Button } from "../ui/button"
import { CampusFormField } from "./campusFormField"
import CourceFormField from "./courceFormField"
import EquivalencesFormField from "./equivalencesFormField"
import { PeriodFormField } from "./periodFormField"
import { TextFormField } from "./textFormField"
import { EstruturaFormField } from "./estruturaFormField"
import { VacanciesFormField } from "./vacanciesFormField"
import type { Dispatch } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "../ui/form"
import { Link } from "react-router"
import { ShieldCheck } from "lucide-react"
import React, { useEffect } from "react"
import axios from "axios"
import { useQuery } from "@tanstack/react-query"
import { envConstants } from "envParser"
import { searchParamsSchema } from "shared"
import type { SearchParamsInput } from "shared"
import { PaginationBar } from "../PaginationBar"

export type SearchParams = SearchParamsInput

export type Opcoes = {
    campus: string[]
    cursos: { codigo: string, nome: string }[]
    estruturas: string[]
}

export function useOpcoes() {
    return useQuery({
        queryKey: ['opcoes'],
        queryFn: async () => {
            const res = await axios.get(`${envConstants.VITE_SERVER_URL}/opcoes`)
            return res.data as Opcoes
        },
        staleTime: Infinity,
    })
}

type Props = {
    setFormData: Dispatch<React.SetStateAction<SearchParams>>
    searchParams: SearchParams
}

export function SearchForm({ setFormData, searchParams }: Props) {

    const { data: periods = [] } = useQuery({
        queryKey: ['periodos'],
        queryFn: async () => {
            const res = await axios.get(`${envConstants.VITE_SERVER_URL}/periodos`)
            return res.data as string[]
        },
        staleTime: Infinity,
    })

    const { data: opcoes } = useOpcoes()

    const formHandler = async (v: SearchParams) => {
        setFormData({ ...v, page: searchParams.page ?? 0, pageSize: searchParams.pageSize ?? 10 })
    };

    const changePage = (page: number) => setFormData(prev => ({ ...prev, page }))
    const changePageSize = (pageSize: number) => setFormData(prev => ({ ...prev, page: 0, pageSize }))

    const form = useForm<SearchParams>({
        resolver: zodResolver(searchParamsSchema),
        defaultValues: {
            codigoCurso: "901",
            periodo: "",
            campus: "AMBOS",
            estruturaMateria: "",
            nomeMateria: "",
            professor: "",
            equivalencias: false,

            vagasOfertadas: [-10, 110],
            vagasRestantes: [-10, 110]
        },
    });

    useEffect(() => {
        if (periods.length > 0 && !form.getValues('periodo')) {
            form.setValue('periodo', periods[0], { shouldValidate: true })
        }
    }, [periods, form])

    useEffect(() => {
        const estruturas = opcoes?.estruturas ?? []
        if (estruturas.length > 0 && !form.getValues('estruturaMateria')) {
            form.setValue('estruturaMateria', estruturas[0], { shouldValidate: true })
        }
    }, [opcoes, form])


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(formHandler)} className="space-y-4" >


                <PeriodFormField form={form} periods={periods} />
                <CourceFormField form={form} cources={opcoes?.cursos ?? []} />
                <EquivalencesFormField form={form} />
                <CampusFormField form={form} campus={opcoes?.campus ?? []} />
                <TextFormField form={form} label="Filtre por professor" nome="professor" placeholder="Professor..." />
                <TextFormField form={form} label="Filtre por matéria" nome="nomeMateria" placeholder="Matéria..." />
                <EstruturaFormField form={form} estruturas={opcoes?.estruturas ?? []} />
                <VacanciesFormField form={form} label="Vagas Ofertadas" name="vagasOfertadas" />
                <VacanciesFormField form={form} label="Vagas Restantes" name="vagasRestantes" />

                <PaginationBar
                    page={searchParams.page ?? 0}
                    pageSize={searchParams.pageSize ?? 10}
                    onPageChange={changePage}
                    onPageSizeChange={changePageSize}
                />

                <Button type="submit" >Enviar</Button>
                <Button onClick={() => {
                    form.reset()
                }} variant={'secondary'} className="ml-2">Limpar</Button>

            </form>
            <Button asChild variant={'ghost'} className="mt-4 w-full">
                <Link to="/admin"><ShieldCheck /> Admin</Link>
            </Button>
        </Form>
    )
}