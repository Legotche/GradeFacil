import type { UseFormReturn } from "react-hook-form";
import React from "react";
import { type SearchParams } from "./searchForm";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";

export function TextFormField({ form, label, nome, placeholder }: { form: UseFormReturn<SearchParams>, nome: "professor" | "nomeMateria" | "estruturaMateria", label: string, placeholder: string }) {
  return (
    <FormField control={form.control} name={nome} render={({ field }) =>
      <FormItem>
        <FormLabel>{label}</FormLabel>
        <FormControl>
          <Input onChange={field.onChange} placeholder={placeholder} />
        </FormControl>
        <FormMessage />
      </FormItem>
    }
    />
  )
}