import axios from 'axios'
import { searchResponseSchema } from "shared";
import type { SearchParamsInput } from "shared";
import { envConstants } from "envParser";

export async function fetchingWrapper(data: SearchParamsInput) {
    console.log('envio: ',data);
    
    
    // const params: SearchParams = {
    //     equivalencias: data.equivalencias,
    //     periodo: data.periodo,
    //     campus: data.campus,
    //     estruturaMateria: data.estruturaMateria,
    //     nomeMateria: data.nomeMateria,
    //     professor: data.professor,
    //     vagasOfertadas: data.vagasOfertadas,
    //     vagasRestantes: data.vagasRestantes,
    //     codigoCurso: data.codigoCurso
        
    // }
    // return
    return axios.get(envConstants.VITE_SERVER_URL, {
        headers: {
            "Content-Type": "application/json",
        },
        params: data,
        paramsSerializer: { indexes: null }
    }).then((resposta) => {

        const parsed = searchResponseSchema.safeParse(resposta.data)
        return resposta.status === 200 && parsed.success ? parsed.data : undefined
    })
}
