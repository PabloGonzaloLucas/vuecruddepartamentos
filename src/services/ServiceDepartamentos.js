import axios from "axios"
import Global from "../Global"
export default class ServiceDepartamentos{
    getDepartamentos(){
        return new Promise(function(resolve){
            let url = Global.urlApiDepartamentos+"api/Departamentos"
            axios.get(url).then(res => {
                var departamentos = res.data
                resolve(departamentos)
            })
        })
    }

    insertDepartamento(departamento){
        return new Promise(function(resolve){
            let url = Global.urlApiDepartamentos + "api/Departamentos"
            axios.post(url, departamento).then(res=>{
                console.log(res)
                resolve(res)
            })
        })
    }

    updateDepartamento(departamento){
        return new Promise(function(resolve){
            let url= Global.urlApiDepartamentos + "api/Departamentos"
            axios.put(url, departamento).then(res =>{
                console.log(res)
                resolve(res)
            })
        })
    }

    findDepartamento(idDepartamento){
        return new Promise(function(resolve){
            let url = Global.urlApiDepartamentos+"api/departamentos/"+idDepartamento
            let departamento = {}
            axios.get(url).then(res => {
                console.log("find departamento")
                departamento = res.data;
                resolve(departamento)
            })
        })
    }

    deleteDepartamento(idDepartamento){
        return new Promise(function(resolve){
            let url = Global.urlApiDepartamentos+"api/departamentos/"+idDepartamento
            axios.delete(url).then(res=>{
                console.log("borrado",res);
                resolve(res)
            })
        })
    }
}