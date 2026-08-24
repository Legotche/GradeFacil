import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import type { UseFormReturn } from "react-hook-form"
import React from "react"
import { type SearchParams } from "./searchForm"
import { ScrollOnHover } from "../ScrollOnHover"


type Props = {
    form: UseFormReturn<SearchParams>
    periods: string[]
}

export function PeriodFormField({ form, periods }: Props) {
    return <FormField control={form.control} name="periodo" render={({ field }) =>
    (
        <FormItem>
            <FormLabel>Periodo</FormLabel>
            <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full">
                        <SelectValue>
                            <ScrollOnHover className="flex-1 min-w-0">{field.value || "Periodo..."}</ScrollOnHover>
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {periods.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                </Select>
            </FormControl>
            <FormMessage />
        </FormItem>
    )
    } />
}

