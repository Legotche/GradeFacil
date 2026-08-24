import type { UseFormReturn } from "react-hook-form";
import { type SearchParams } from "./searchForm";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ScrollOnHover } from "../ScrollOnHover";

type Props = {
    form: UseFormReturn<SearchParams>
    estruturas: string[]
}

export function EstruturaFormField({ form, estruturas }: Props) {
    return <FormField
        control={form.control}
        name="estruturaMateria"
        render={({ field }) => (
            <FormItem>
                <FormLabel>Estrutura do curso</FormLabel>
                <Select value={field.value || undefined} onValueChange={field.onChange}>
                    <FormControl>
                        <SelectTrigger className="w-full">
                            <SelectValue>
                                <ScrollOnHover className="flex-1 min-w-0">{field.value || "Estrutura..."}</ScrollOnHover>
                            </SelectValue>
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {estruturas.map((e) => (
                            <SelectItem key={e} value={e}>{e}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />;
}

export default EstruturaFormField;
