import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurso(curso: { codigo: string; nome: string }) {
  return curso.nome.startsWith(`${curso.codigo} - `)
    ? curso.nome.slice(curso.codigo.length + 3)
    : curso.nome
}
