import { createRouter, createWebHistory } from "vue-router";
import CreateDepartamento from "./components/CreateDepartamento.vue"
import UpdateDepartamento from "./components/UpdateDepartamento.vue"
import DepartamentosComponent from "./components/DepartamentosComponent.vue"
import DeleteComponent from "./components/DeleteComponent.vue"
import DetailsDepartamento from "./components/DetailsDepartamento.vue"
const myRoutes = [
    { path: "/create", component: CreateDepartamento },
    // use "/update" to match the MenuComponent router-link
    // { path: "/update", component: UpdateDepartamento },
    { path: "/", component: DepartamentosComponent },
    { path: "/details/:id/:nombre/:localidad", component: DetailsDepartamento},
    { path: "/update/:id", component: UpdateDepartamento},
    { path: "/delete/:id", component: DeleteComponent}
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router