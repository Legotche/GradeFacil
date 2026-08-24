import { prisma } from "../lib/prisma";
import { buscarCursos, buscarDisciplinas } from "../util/searchFunctions";

const CAMPUS = ["VARZEA GRANDE" ,"CUIABA"] as const

export default async function update(periodo:string) {

    const cursosPromises = CAMPUS.map(campus => buscarCursos(campus));
    const cursosPorCampus = await Promise.all(cursosPromises);
    const cursos = cursosPorCampus.flat(); 

    await prisma.curso.createMany({
        data: cursos,
        skipDuplicates: true 
    })

    await updateByCourceArray(cursos,periodo)

}




export async function updateByCourceArray(cources:{nome: string;codigo: string;campus: "VARZEA GRANDE" | "CUIABA";}[], periodo:string) {
    
    for (const curso of cources) {

        const instancias = await buscarDisciplinas(curso.codigo, curso.campus, periodo)

        if (instancias === undefined) continue
        
        // const materias = await prisma.materia.createManyAndReturn({
        //     skipDuplicates: true,
        //     data: instancias.map((instancia)=>{
        //         return { nome: instancia.nome, codigo: instancia.codigo, estrutura: instancia.estrutura, cursoCodigo: curso.codigo }
        //     })
        // })

        for (const instancia of instancias) {

            const horariosDaInstancia = []
            // const horariosDaInstancia = await prisma.horario.createManyAndReturn({
            //     skipDuplicates:true,
            //     data: instancia.horarios
            // })
            for(const horario of instancia.horarios){
                horariosDaInstancia.push(
                    await prisma.horario.upsert({
                        create: horario,
                        where: { diaDaSemana_inicio_fim: horario },
                        update: {}
                    })
                )
            }
            
            const materiaId = await prisma.materia.upsert({
                where: {
                    nome_estrutura_cursoCodigo: {
                        nome: instancia.nome,
                        estrutura: instancia.estrutura,
                        cursoCodigo: curso.codigo,
                    },
                },
                update: {
                    
                },
                create: {
                    nome: instancia.nome,
                    codigo: instancia.codigo,
                    estrutura: instancia.estrutura,
                    cursoCodigo: curso.codigo,
                },
                select:{id:true}
            });
            
            await prisma.instancia.upsert({
                where: {
                    periodo_turma_materiaId:{
                        periodo: periodo,
                        turma: instancia.turma,
                        materiaId: materiaId.id,
                    }
                },
                update: {
                    professor: instancia.professor,
                    horarios: {connect: horariosDaInstancia},
                    salas: instancia.salas,
                    vagasRestantes: instancia.vagasRestantes,
                    vagasOfertadas: instancia.vagasOfertadas,
                    semestre: instancia.semestre,
                },
                create: {
                    periodo: periodo,
                    turma: instancia.turma,
                    professor: instancia.professor,
                    horarios: {connect:horariosDaInstancia},
                    salas: instancia.salas,
                    vagasRestantes: instancia.vagasRestantes,
                    vagasOfertadas: instancia.vagasOfertadas,
                    semestre: instancia.semestre,
                    materiaId: materiaId.id
                },
            });
        }
    }
}