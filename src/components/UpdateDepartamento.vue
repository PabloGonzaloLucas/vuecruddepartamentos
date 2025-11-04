<template>
  <div>
    <form>
        <label>Numero</label>
        <input type="number" v-model="departamento.numero">
        <label>Nombre</label>
        <input type="text" v-model="departamento.nombre">
        <label>Localidad</label>
        <input type="text" v-model="departamento.localidad">
        <button @click.prevent="updateDept">Editar</button>
    </form>
  </div>
</template>

<script>
import ServiceDepartamentos from '../services/ServiceDepartamentos.js'
const servicio = new ServiceDepartamentos()
export default {
    data(){
        return{
            departamento: {} 
            // departamento: {
            //     numero: 0,
            //     nombre: "",
            //     localidad: ""
            // }
        }
    },
    methods:{
        updateDept(){
            servicio.updateDepartamento(this.departamento).then(res=>{
                console.log("updated",res)
                this.$router.push("/")
            })
        }
    },
    mounted(){
        servicio.findDepartamento(this.$route.params.id).then(res=>{
            this.departamento = res;
        })
    }
}
</script>

<style>

</style>