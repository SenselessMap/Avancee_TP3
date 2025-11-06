<template>
  <div id="app">
    <nav>
		<!--<router-link to="/product-list">Product List</router-link>-->
		<!--<router-link to="/exam">Exam</router-link>-->
		<router-link to="/">Accueil</router-link>
		<router-link to="/forfaits">Nos forfaits</router-link>
		<router-link to="/about">Notre mission</router-link>
    </nav>

    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
}
</script>

<style>
nav {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  background-color: #a8abff;
}

nav a {
  background-color: #5067bd;
  padding: 10px;
  border-radius: 5px;
  font-weight: bold;
  transition-duration: 0.2s;
  color: black;
  text-decoration: none;
}

nav a:hover {
  background-color: #2d418dff;
  color: white;
  text-decoration: underline;
}
</style>
