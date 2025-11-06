<template>
	<div class="p-6 text-center">
		<h1 class="text-3xl font-bold mb-4">TP de voyage</h1>
		<p class="text-lg">
			Bienvenue
		</p>
	</div>
</template>

<script>
export default {
	name: 'HomePage',
}
</script>

<style scoped>
a {
	color: black;
}

nav {
	display: flex;
	justify-content: center; 
	gap: 20px;
	padding: 20px;
	flex-direction: row;
	background-color:#a8abff;

	font-size: 20px;
}

nav a {
	background-color: #5067bd;
	padding: 10px;
	border-radius: 5px;
	font-weight: bold;
	transition-duration: 0.2s;
}

nav a:hover {
	background-color: #2d418dff;
	color: white;
	text-decoration: underline;
}
</style>
