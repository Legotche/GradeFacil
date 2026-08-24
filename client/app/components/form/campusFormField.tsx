import type { UseFormReturn } from "react-hook-form";
import { type SearchParams } from "./searchForm";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ScrollOnHover } from "../ScrollOnHover";

type Props = {
    form: UseFormReturn<SearchParams>
    campus: string[]
}

const CAMPUS_LABELS: Record<string, string> = {
    "AMBOS": "Ambos",
    "CUIABA": "Cuiabá",
    "VARZEA GRANDE": "Várzea Grande",
}

export function CampusFormField({ form, campus }: Props) {
    return <FormField
        control={form.control}
        name="campus"
        render={({ field }) => (

            <FormItem >

                <FormLabel>Campus</FormLabel>
                <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                        <SelectValue>
                            <ScrollOnHover className="flex-1 min-w-0">{CAMPUS_LABELS[field.value ?? ""] ?? field.value ?? "Campus..."}</ScrollOnHover>
                        </SelectValue>
                    </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="AMBOS">Ambos</SelectItem>
                            {campus.filter((c) => c !== "AMBOS").map((c) => (
                                <SelectItem key={c} value={c}>{CAMPUS_LABELS[c] ?? c}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </FormControl>

                <FormMessage />

            </FormItem>
        )} />;
}
