<template>
  <div>
    <h1>Borrar</h1>
    <button>Borrar</button>
  </div>
</template>

<script>
import ServiceDepartamentos from '../services/ServiceDepartamentos.js'
const servicio = new ServiceDepartamentos()
export default {
  name:"DeleteComponent",
  data(){
    return{
      id: this.$route.params.id
    }
  },
  mounted(){
    var res= confirm("Quieres borrar?")
    if(res){
      servicio.deleteDepartamento(this.id).then(()=>{
        alert("borrado")
        this.$router.push('/')
      })
    }
  }
}
</script>

<style>

</style>