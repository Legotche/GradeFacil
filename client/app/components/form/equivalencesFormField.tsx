import type { UseFormReturn } from "react-hook-form"
import React from "react"
import { type SearchParams } from "./searchForm"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { Switch } from "../ui/switch"

type Props = {
    form: UseFormReturn<SearchParams>
}

function EquivalencesFormField({ form }: Props) {
    return <FormField control={form.control} name="equivalencias" render={({ field }) => {
        return <FormItem>
            <FormLabel>
                <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                Bucar por equivalencias?
            </FormLabel>
            <FormMessage />
        </FormItem>
    }} />
}

export default EquivalencesFormField