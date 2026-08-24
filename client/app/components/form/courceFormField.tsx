import type { UseFormReturn } from "react-hook-form";
import { type SearchParams } from "./searchForm";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Popover, PopoverTrigger } from "@radix-ui/react-popover";
import { Button } from "../ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { PopoverContent } from "../ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { cn, formatCurso } from "~/lib/utils";
import { ScrollOnHover } from "../ScrollOnHover";
import React from "react";

type Props = {
    form: UseFormReturn<SearchParams>
    cources: { nome: string, codigo: string }[]
}

function CourceFormField({ form, cources }: Props) {
    return <FormField control={form.control} name="codigoCurso" render={({ field }) =>
        <FormItem>
            <FormLabel>Selecione seu curso</FormLabel>
            <Popover>
                <PopoverTrigger asChild >
                    <FormControl>
                        <Button
                            variant={"outline"}
                            role="combobox"
                            className={cn("w-full justify-between truncate ", !field.value && "text-muted-foreground")}
                        >
                            {
                                field.value && cources.find((c) => c.codigo === field.value)
                                    ? <ScrollOnHover className="flex-1 min-w-0 text-left">{formatCurso(cources.find((c) => c.codigo === field.value)!)}</ScrollOnHover>
                                    : "Curso..."
                            }

                            <ChevronsUpDown className="opacity-50" />
                        </Button>
                    </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command filter={(value, search) => {
                        // Encontra o objeto do curso pelo código (que é o value do CommandItem)
                        const course = cources.find((c) => c.codigo === value);
                        // Cria uma string combinada para busca (nome + código)
                        const searchContent = `${course?.nome} ${course?.codigo}`.toLowerCase();
                        const searchTerm = search.toLowerCase();
                        return (searchContent.includes(searchTerm)) ? 1 : 0; // Caso contrário, esconde o item
                    }}>
                        <CommandInput placeholder="Curso..." />
                        <CommandList>
                            <CommandEmpty > Não encontrado! </CommandEmpty>
                            <CommandGroup>
                                {cources.map((c) =>
                                    <CommandItem  key={c.codigo} onSelect={() => { form.setValue("codigoCurso", c.codigo); }} value={c.codigo}>
                                        {formatCurso(c)}
                                        <Check className={cn("ml-auto", c.codigo === field.value ? "opacity-100" : "opacity-0")} />
                                    </CommandItem>
                                )}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
            <FormMessage />
        </FormItem>

    }>
    </FormField>;
}

export default CourceFormField