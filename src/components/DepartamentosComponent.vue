<template>
  <div>
    <img src="../assets/logo.png" alt="" v-if="status ==false">
    <table class="table table-bordered table-hover table-striped table-dark">
        <thead>
            <tr>
                <th>Numero</th>
                <th>Nombre</th>
                <th>Localidad</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="dept in departamentos" :key="dept">
                <td>{{dept.numero}}</td>
                <td>{{dept.nombre}}</td>
                <td>{{dept.localidad}}</td>
                <td>
                    <!-- <button class="btn btn-danger me-2" @click="borrar(dept.numero)" to='/borrar'>Borrar</button> -->
                    <router-link class="btn btn-danger me-2" :to="'/delete/'+dept.numero">Borrar</router-link>
                    <router-link class="btn btn-info me-2" :to="'/details/'+dept.numero+'/'+dept.nombre+'/'+dept.localidad">Detalles</router-link>
                    <router-link class="btn btn-light" :to="'/update/'+dept.numero">Editar</router-link>
                </td>
                <!-- <td><button class="btn btn-danger" @click="borrar(dept.numero)">Borrar</button></td>
                <td><button class="btn btn-info" @click="detalles(dept)">Detalles</button></td> -->
            </tr>
        </tbody>
    </table>
  </div>
</template>

<script>
import ServiceDepartamentos from '../services/ServiceDepartamentos.js'
const servicio = new ServiceDepartamentos()
export default {
    name:"DepartamentosComponent",
    data(){
        return{
            departamentos: [],
            status: false
        }
    },
    methods:{
        // detalles(departamento){

        // },
        loadDepartamentos(){
            servicio.getDepartamentos().then(res=>{
            this.departamentos = res
            this.status = true
            })
        },
        borrar(id){
            servicio.deleteDepartamento(id).then(res=>{
                console.log("borrado",res)
                this.loadDepartamentos()
            })
        }
    },
    mounted(){
       this.loadDepartamentos()
    }
}
</script>

<style>

</style>