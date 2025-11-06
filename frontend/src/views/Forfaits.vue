<template>
	<div class="p-6">
		<h1 class="text-2xl font-bold mb-4">Forfaits</h1>
		<form @submit.prevent="submitForm" class="mb-6 bg-gray-100 p-4 rounded">
			<input v-model="form.nom" placeholder="Nom" class="border p-2 mb-2 w-full"/>
			<textarea v-model="form.description" placeholder="Description" class="border p-2 mb-2 w-full"></textarea>
			<input v-model="form.prix" type="number" step="0.01" placeholder="Prix" class="border p-2 mb-2 w-full"/>
			<input v-model="form.image" placeholder="Image URL" class="border p-2 mb-2 w-full"/>
			<input v-model="form.categorie" placeholder="Catégorie" class="border p-2 mb-2 w-full"/>
			<button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">
				{{ form.id ? 'Update' : 'Add' }}
			</button>
		</form>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
			<div v-for="forfait in forfaits" :key="forfait.id" class="border p-4 rounded shadow">
				<img :src="forfait.image" alt="" class="mb-2 w-full h-32 object-cover rounded"/>
				<h2 class="font-bold text-lg">{{ forfait.nom }}</h2>
				<p>{{ forfait.description }}</p>
				<p class="font-semibold">Prix: ${{ forfait.prix }}</p>
				<p>Catégorie: {{ forfait.categorie }}</p>
				<div class="mt-2 flex gap-2">
					<button @click="editForfait(forfait)" class="bg-yellow-400 text-white px-2 py-1 rounded">Edit</button>
					<button @click="deleteForfait(forfait.id)" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import axios from 'axios'

const API_BASE = `${window.location.protocol}//${window.location.hostname}:3000`

export default {
	name: 'ForfaitsPage',
	data() {
		return {
		forfaits: [],
		form: {
			id: null,
			nom: '',
			description: '',
			prix: '',
			image: '',
			categorie: ''
		}
		}
	},
	created() {
		this.getForfaits()
	},
	methods: {
		async getForfaits() {
		const res = await axios.get(`${API_BASE}/forfaits`)
		this.forfaits = res.data
		},
		async submitForm() {
		if (this.form.id) {
			await axios.put(`${API_BASE}/forfaits/${this.form.id}`, this.form)
		} else {
			await axios.post(`${API_BASE}/forfaits`, this.form)
		}
		this.resetForm()
		this.getForfaits()
		},
		editForfait(forfait) {
		this.form = { ...forfait }
		},
		async deleteForfait(id) {
		await axios.delete(`${API_BASE}/forfaits/${id}`)
		this.getForfaits()
		},
		resetForm() {
		this.form = { id: null, nom: '', description: '', prix: '', image: '', categorie: '' }
		}
	}
}
</script>

