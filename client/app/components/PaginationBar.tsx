import { Button } from "./ui/button"
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "./ui/pagination"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "./ui/select"

type Props = {
    page: number
    pageSize: number
    hasNext?: boolean
    onPageChange: (page: number) => void
    onPageSizeChange: (pageSize: number) => void
}

export function PaginationBar({ page, pageSize, hasNext = true, onPageChange, onPageSizeChange }: Props) {
    return (
        <div className="flex items-center justify-between gap-4 py-2">
            <Select value={String(pageSize)} onValueChange={(v) => onPageSizeChange(Number(v))}>
                <SelectTrigger className="w-20">
                    <SelectValue placeholder='Páginas' />
                </SelectTrigger>
                <SelectContent align="start">
                    <SelectGroup>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="100">100</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>

            <Pagination className="mx-0 w-auto">
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious size='default' onClick={(e) => {
                            e.preventDefault();
                            if (page > 0) onPageChange(page - 1);
                        }} />
                    </PaginationItem>
                    <Button type="button" size="default" variant="ghost" className="cursor-default hover:bg-transparent">
                        {page}
                    </Button>
                    <PaginationItem>
                        <PaginationNext size='default' onClick={(e) => {
                            e.preventDefault();
                            if (hasNext) onPageChange(page + 1);
                        }} />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    )
}