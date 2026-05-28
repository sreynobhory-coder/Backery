<template>
  <section class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 select-none">

    <!-- Header -->
    <div class="text-center mb-10">

      <h1 class="text-3xl sm:text-4xl font-serif text-red-900 mb-2">
        Our Breads Menu
      </h1>

      <p class="text-red-400 text-xs sm:text-sm tracking-widest uppercase">
        Fresh & Delicious Every Day
      </p>

      <div class="mt-3 mx-auto w-16 h-1 bg-red-400 rounded-full"></div>

    </div>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

      <!-- Card -->
      <div
        v-for="cake in cakes"
        :key="cake.id"
        class="bg-white border border-gray-100 rounded-2xl p-3 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      >

        <!-- Image -->
        <div
          class="rounded-xl relative overflow-hidden flex items-center justify-center aspect-square bg-orange-50"
        >

          <img
            :src="cake.img"
            :alt="cake.name"
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />

          <!-- Badge -->
          <div
            class="absolute top-3 left-3 bg-red-600 text-white text-[10px] sm:text-xs px-3 py-1 rounded-full font-bold"
          >
            Fresh Bread
          </div>

        </div>

        <!-- Content -->
        <div class="mt-4 space-y-2 text-left">

          <!-- Name -->
          <h3
            class="font-extrabold text-sm sm:text-lg text-gray-900 tracking-tight leading-tight line-clamp-2"
          >
            {{ cake.name }}
          </h3>

          <!-- Rating -->
          <p class="text-amber-400 text-sm sm:text-lg tracking-tight">
            ★★★★★
          </p>

          <!-- Price + Quantity -->
          <div class="flex items-center justify-between mt-3">

            <!-- Price -->
            <div>
              <span class="block font-black text-base sm:text-lg text-red-900">
                ${{ cake.price }}
              </span>
            </div>

            <!-- Quantity -->
            <div
              class="flex items-center border border-gray-200 rounded-full overflow-hidden"
            >

              <!-- Minus -->
              <button
                @click="decreaseQty(cake)"
                class="px-3 py-1 hover:bg-gray-100 duration-200"
              >
                -
              </button>

              <!-- Quantity -->
              <span class="px-3 text-sm font-bold">
                {{ cake.qty }}
              </span>

              <!-- Plus -->
              <button
                @click="increaseQty(cake)"
                class="px-3 py-1 hover:bg-gray-100 duration-200"
              >
                +
              </button>

            </div>

          </div>

          <!-- Button -->
          <div class="pt-2">

            <button
              class="w-full bg-[#FFCC00] text-gray-900 font-black text-xs sm:text-sm py-2.5 rounded-full uppercase tracking-wider hover:bg-amber-400 transition-colors duration-300"
            >
              🛒 Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<script setup>
import { ref } from 'vue'

const cakes = ref([
  {
    id: '1',
    name: 'Chocolate Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/c8/8b/af/c88baf263084b89e95b2aef51750bd48.jpg'
  },
  {
    id: '2',
    name: 'Black Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/f9/91/50/f991505ccd4167cbdf25259e052d73a5.jpg'
  },
  {
    id: '3',
    name: 'Chocolate Roll Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/a6/06/4b/a6064be720b78f83e35657231c6f964d.jpg'
  },
  {
    id: '4',
    name: 'Strawberry Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/0e/56/a3/0e56a38ed423d12fdd48187be13b097c.jpg'
  },
  {
    id: '5',
    name: 'Matcha Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/27/9f/85/279f852231eb4e643b83d9b7305dfd33.jpg'
  },
  {
    id: '6',
    name: 'Vanilla Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/4d/f4/fe/4df4fe9d1b9870e9999ce12976294e37.jpg'
  },
  {
    id: '7',
    name: 'Blueberry Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/38/2f/88/382f881408f067e1ec24236d6ec4e34c.jpg'
  },
  {
    id: '8',
    name: 'Red Velvet Bread',
    price: '7.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/a8/3d/60/a83d60b1706867703ca434503c702534.jpg'
  },
  { id: '9',  
    name: 'Chocolate Cake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/3b/27/bc/3b27bc42efffb9203835ab62acfd42f0.jpg' }, 
  { id: '10', 
    name: 'Black Forest Cherry Gateau', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/96/df/b8/96dfb8b1a7ac9a266b1f856dbbca731a.jpg' }, 
  { id: '11', 
    name: 'Chocolate Fudge Cake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/74/8c/de/748cde6c355df027c1e0d4e6e8161a2f.jpg' }, 
  { id: '12', 
    name: 'Strawberry Cream Chiffon', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/df/1f/8d/df1f8d358e19566d395c2fbdff23bec6.jpg' }, 
  { id: '13', 
    name: 'Matcha Pistachio Mousse', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/cb/e5/12/cbe512bac860ffc4c8c4817db552dc8c.jpg' }, 
  { id: '14', 
    name: 'Vanilla Birthday Cake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/36/d0/51/36d051ddb2ca542184f1cc2c839ff080.jpg' }, 
  { id: '15', 
    name: 'Blueberry Cheesecake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/6e/d5/cb/6ed5cbf2c25421d9e08851f36a12b41b.jpg' }, 
  { id: '16', 
    name: 'Red Velvet Cake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/54/8a/f0/548af0a716cbe40bc346f4ce55f8c75f.jpg' },
  { id: '17', 
    name: 'Chocolate Cake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/c4/32/fb/c432fbe807bab969361b73d59e704346.jpg' }, 
  { id: '18', 
    name: 'Chocolate Fudge Cake', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/42/6b/38/426b38411f9dc7fcc375e85b31fdcdc3.jpg' }, 
  { id: '19', 
    name: 'Strawberry Cream Chiffon', 
    price: '7.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/236x/2e/5a/be/2e5abeb6703aaf1af93d398e7430bad8.jpg' }, 
  { id: '20', 
    name: 'Strawberry Cream Chiffon', 
    price: '7.50', 
    qty: 1, img: 'https://i.pinimg.com/736x/52/98/87/5298876b8c4aec8919db6b77da6a1126.jpg' }
])

const increaseQty = (cake) => {
  cake.qty++
}

const decreaseQty = (cake) => {
  if (cake.qty > 1) {
    cake.qty--
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>