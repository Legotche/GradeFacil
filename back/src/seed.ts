import * as cheerio from 'cheerio';

enum Campus {
    'vg' = 7,
    'cuiaba' = 1,
}

type Resposta = {
    cursoFiltro:{
        text: string;
        value: string;
    }[]
}

const periodos = ['20251', '20242', '20241', '20232', '20231'];

async function buscarCursos(campusId: Campus = Campus.vg) {
    const respostaBruta = await fetch( `https://academico-siga.ufmt.br/ufmt.portalacademico/ConsultaOferta/setDropDrownList?type=campusId&value=${campusId}`,{
        method: 'POST',
        headers:{
            'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'
        }
    })
    const a = await respostaBruta.json() as Resposta;
    // const a = await respostaBruta.text();
    console.log(a.cursoFiltro[2].text);
}

async function buscarDisciplinas(codigoCurso: string ,campus:Campus , periodo: string) {

    const respostaBruta = await fetch(`https://academico-siga.ufmt.br/ufmt.portalacademico/ConsultaOferta`,{
        method:'POST',
        body:`campusId=${campus}&cursoId=${codigoCurso}&periodo=${periodo}&__RequestVerificationToken=CfDJ8FvX6GybaJdNqa-fD_YUaqcnj9nY7kGl8tRhm6oqqyx4jAdtfbK0WNgOv3JIOGIp_jia8CR0Mm0S_Gv07SXei1sCXLDM3S0kXJ8bfKol3kmklyGPRNeAnWzoSx-BVsbr3VrXcRNfha3XTaB8qBMfA30`,
        headers:{
            'accept':"text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "accept-encoding":"gzip, deflate, br, zstd",
            "accept-language":"pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7,fr;q=0.6",
            "content-type":"application/x-www-form-urlencoded",
        }
    })
    
    // console.log(await respostaBruta.text());
    const $ = cheerio.load(await respostaBruta.text());

    console.log(
        $.html()?.includes(' encontrado para os filtros utilizados') ? '\n\n\n\tNenhuma disciplina encontrada\n\n\n' : '\n\n\n\tDisciplinas encontradas\n\n\n'
    );
    


    // $('body').text()
    $('table > tbody > tr').each( (i, e)=>{

        const celulas = $(e).find('td')
        
        let nome = $(celulas[0]).text().trim();
        let professor = $(celulas[1]).text().trim();
        let semestre = $(celulas[2]).text().trim();
        let estrutura = $(celulas[3]).text().trim();
        let horario = $(celulas[4]).text().trim();
        let sala = $(celulas[5]).text().trim();
        let vagasOfertadas = $(celulas[6]).text().trim();
        let vagasRestantes = $(celulas[7]).text().trim();
        
        console.log(`Nome: ${nome}\nProfessor: ${professor}\nSemestre: ${semestre}\nEstrutura: ${estrutura}\nHorário: ${horario}\nSala: ${sala}\nVagas Ofertadas: ${vagasOfertadas}\nVagas Restantes: ${vagasRestantes}`);
        
        console.log("========================================================");
        
        
    } )

    
    

    

}

buscarDisciplinas('903', Campus.vg, '20251');
// buscarCursos(Campus.cuiaba);