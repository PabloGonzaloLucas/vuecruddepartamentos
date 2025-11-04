<template>
  <div>
    <h1>Create</h1>
    <form>
        <label>Numero</label>
        <input type="number" v-model="departamento.numero">
        <label>Nombre</label>
        <input type="text" v-model="departamento.nombre">
        <label>Localidad</label>
        <input type="text" v-model="departamento.localidad">
        <button @click.prevent="createDept">Crear</button>
    </form>
  </div>
</template>

<script>
import ServiceDepartamentos from '../services/ServiceDepartamentos.js'
const servicio = new ServiceDepartamentos()
export default {
    name: "CreateDepartamento",
    data(){
        return{
            departamento: {
                numero: 0,
                nombre: "",
                localidad: ""
            }
        }
    },
    methods:{
        createDept(){
            servicio.insertDepartamento(this.departamento).then(res=>{
                console.log("creado",res)
                this.$router.push("/")
            })
        }
    }
}
</script>

<style>

</style>