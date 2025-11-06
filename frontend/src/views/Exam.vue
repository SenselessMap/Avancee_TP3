<template>
  <div class="p-6 text-center">
    <h1 class="text-4xl font-bold mb-4">To Do List</h1>
    <div class="text-2xl font-semibold mb-2">React Exam</div>
    <div class="text-xl mb-6">Developed by: Hannah Lauzon</div>
    <router-link to="/" class="text-blue-600 underline">Go back</router-link>
  </div>
</template>

<script>
export default {
  name: "ExamPage",
  props: ["name"]
}
</script>
