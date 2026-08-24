import * as cheerio from 'cheerio';

export interface Horario {
    diaDaSemana: string,
    inicio: string,
    fim: string
}

export async function buscarCursos(campus: 'VARZEA GRANDE'|'CUIABA' ) {
    const campusId = (campus === "VARZEA GRANDE") ? 7 : 1

    const respostaBruta = await fetch( `https://academico-siga.ufmt.br/ufmt.portalacademico/ConsultaOferta/setDropDrownList?type=campusId&value=${campusId}`,{
        method: 'POST',
        headers:{
            'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'
        }
    })
    if (respostaBruta.status !== 200) {
        throw new Error( `Não foi possivel obter os cursos do portal da UFMT, status: ${respostaBruta.status} - ${respostaBruta.statusText}`)
    }
        const { cursoFiltro } = await respostaBruta.json() as { cursoFiltro:{ text: string, value: string }[] };
    
    return cursoFiltro.map( (v, i)=>{
        return { nome: v.text, codigo: v.value , campus}
    } )

}

export async function buscarDisciplinas(codigoCurso: string ,campus: 'VARZEA GRANDE'|'CUIABA' , periodo: string) {

    const campusId = (campus === "VARZEA GRANDE") ? 7 : 1

    const respostaBruta = await fetch(`https://academico-siga.ufmt.br/ufmt.portalacademico/ConsultaOferta`,{
        method:'POST',
        body:`campusId=${campusId}&cursoId=${codigoCurso}&periodo=${periodo}&__RequestVerificationToken=CfDJ8FvX6GybaJdNqa-fD_YUaqcnj9nY7kGl8tRhm6oqqyx4jAdtfbK0WNgOv3JIOGIp_jia8CR0Mm0S_Gv07SXei1sCXLDM3S0kXJ8bfKol3kmklyGPRNeAnWzoSx-BVsbr3VrXcRNfha3XTaB8qBMfA30`,
        headers:{
            'accept':"text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "accept-encoding":"gzip, deflate, br, zstd",
            "accept-language":"pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7,fr;q=0.6",
            "content-type":"application/x-www-form-urlencoded",
        }
    })

    if (respostaBruta.status !== 200) {
        throw new Error( `Não foi possivel obter os horarios do portal da UFMT, status: ${respostaBruta.status} - ${respostaBruta.statusText}`)
    }

    const $ = cheerio.load(await respostaBruta.text());

    if ( $.html()?.includes(' encontrado para os filtros utilizados') ) {
        return
    }
    
    return $('table > tbody > tr').map( (i, e)=>{

        const celulas = $(e).find('td')

        let codigo = $(celulas[0]).text().split(' - ')[0].trim()
        let nome = $(celulas[0]).text().split(' - ')[1].split(', Turma ')[0].trim();
        let turma = $(celulas[0]).text().split(', Turma ')[1].trim();
        let professor = $(celulas[1]).text().trim();
        let semestre =  $(celulas[2]).text().trim() === "Optativa" ? null : Number($(celulas[2]).text().trim())
        let estrutura = $(celulas[3]).text().trim();
        let horarios = stringToSchedule($(celulas[4]).text().replace(/\s+/g, ' ').trim())
        let salas = $(celulas[5]).text().replace(/\s+/g, ' ').trim();
        let vagasOfertadas = Number( $(celulas[6]).text().trim() )
        let vagasRestantes = Number( $(celulas[7]).text().trim() )


        return {codigo, nome, turma, professor, semestre, estrutura, horarios, salas, vagasOfertadas, vagasRestantes}

    } ).toArray()
}

export function stringToSchedule(texto: string) {
    // Segunda-feira das 09:30 às 11:30 Quinta-feira das 07:30 às 09:30
    
    const resultados: Horario[] = [];

    const regex = /([\p{L}\s\/-]+) das (\d{2}:\d{2}) às (\d{2}:\d{2})/gu;
    const matches = [...texto.matchAll(regex)]

    if (matches.length === 0) return resultados

    for (const match of matches) {

        resultados.push({
            diaDaSemana: match[1].trim(),
            inicio: match[2].trim(),
            fim: match[3].trim(),
        });
    }

    return resultados

}


