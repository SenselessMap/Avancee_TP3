<template>
<section class="py-5">
  <table class="table-auto w-full bg-white shadow-md rounded-lg overflow-hidden">
      <thead>
          <tr class="border-b-2 border-gray-900">
              <th class="px-4 py-2">Id</th>
              <th class="px-4 py-2">Name</th>
              <th class="px-4 py-2">Description</th>
              <th class="px-4 py-2">Price</th>
              <th class="px-4 py-2">Type</th>
          </tr>
      </thead>
      <tbody>
          <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-1000 even:dark:bg-gray-800 border-b dark:border-gray-70">
              <td class="px-4 py-2">1</td>
              <td class="px-4 py-2">Sport Sneakers</td>
              <td class="px-4 py-2">High-performance sport sneakers designed for optimal comfort and style.</td>
              <td class="px-4 py-2">$ 599.00</td>
              <td class="px-4 py-2">Footwear</td>
          </tr>
          <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-100 even:dark:bg-gray-800 border-b dark:border-gray-70">
              <td class="px-4 py-2">2</td>
              <td class="px-4 py-2">Gift Bag</td>
              <td class="px-4 py-2">Elegant gift bag suitable for various occasions with a unique and stylish design.</td>
              <td class="px-4 py-2">$ 99.00</td>
              <td class="px-4 py-2">Accessories</td>
          </tr>
          <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-1000 even:dark:bg-gray-800 border-b dark:border-gray-70">
              <td class="px-4 py-2">3</td>
              <td class="px-4 py-2">Smart Watch</td>
              <td class="px-4 py-2">Advanced smartwatch with fitness tracking, heart rate monitoring, and smart notifications.</td>
              <td class="px-4 py-2">$ 249.97</td>
              <td class="px-4 py-2">Electronics</td>
          </tr>
          <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-100 even:dark:bg-gray-800 border-b dark:border-gray-70">
              <td class="px-4 py-2">4</td>
              <td class="px-4 py-2">Plant Shelves</td>
              <td class="px-4 py-2">Stylish and functional plant shelves for displaying your favorite plants at home.</td>
              <td class="px-4 py-2">$ 249.97</td>
              <td class="px-4 py-2">Home Decor</td>
          </tr>
      </tbody>
  </table>
</section>
</template>


<script>
export default {
  name: "ProductList"
}
</script>

<style scoped> td {color:white;}</style>