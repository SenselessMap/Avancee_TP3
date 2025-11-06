import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Forfaits from '../views/Forfaits.vue'
import About from '../views/About.vue'
import ProductList from '../views/ProductList.vue'
import Exam from '../views/Exam.vue'


const routes = [
	{ path: '/', name: 'Home', component: Home },
	{ path: '/forfaits', name: 'Forfaits', component: Forfaits },
	{ path: '/about', name: 'About', component: About },
	{ path: '/product-list', component: ProductList },
	{ path: '/exam', name: 'Exam', component: Exam, props: { name: 'Hannah Lauzon' } }

	
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})


export default router
