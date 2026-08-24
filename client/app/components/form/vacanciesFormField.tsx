import type { UseFormReturn } from "react-hook-form";
import { type SearchParams } from "./searchForm";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Slider } from "../ui/slider";
import React from "react";

type Props = {
    form: UseFormReturn<SearchParams>,
    name: "vagasRestantes" | "vagasOfertadas",
    label: string
}

export function VacanciesFormField({ form, label, name }: Props) {
    return <FormField control={form.control} name={name} render={({ field }) =>
        <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
                <Slider step={10} min={-10} max={110} defaultValue={[-999,999]} value={field?.value} onValueChange={field.onChange}></Slider>
            </FormControl>
            {
                field.value?.[0] === -10 && field.value?.[1] === 110
                    ? null
                    : <span className="text-foreground text-sm">De {field.value?.[0] ?? 'A'} a {field.value?.[1] ?? 'B'}.</span>
            }
            <FormMessage />
        </FormItem>
    } />
}