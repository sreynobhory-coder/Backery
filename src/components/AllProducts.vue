<template>
  <section class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 select-none">

    <!-- Header -->
    <div class="text-center mb-10">
      <h1 class="text-3xl sm:text-4xl font-serif text-red-900 mb-2">
        Our Bakery Menu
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
            Best Seller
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
    name: 'Chocolate Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/7f/0e/22/7f0e220f3f3f74d464aa26e03bc69c0c.jpg'
  },
  {
    id: '2',
    name: 'Coconut Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/36/97/8e/36978e3d44fcddba41ace35d8b5f48e2.jpg'
  },
  {
    id: '3',
    name: 'Blueberry Bread',
    price: '42.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/38/2f/88/382f881408f067e1ec24236d6ec4e34c.jpg'
  },
  {
    id: '4',
    name: 'Red Velvet Bread',
    price: '50.00',
    qty: 1,
    img: 'https://i.pinimg.com/736x/a8/3d/60/a83d60b1706867703ca434503c702534.jpg'
  },
  {
    id: '5',
    name: 'Italian Tiramisu',
    price: '49.99',
    qty: 1,
    img: 'https://i.pinimg.com/736x/d9/2a/8f/d92a8f5669d1c84974c64e2acb603bb5.jpg'
  },
  {
    id: '6',
    name: 'Creamy Tiramisu',
    price: '35.99',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/e2/b8/bb/e2b8bb8b5e51b7bd449b8541f7de34d1.jpg'
  },
    {
    id: '7',
    name: 'Black Sugar Café',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/92/1b/43/921b43ce44dfb88ed3dbdfa7d639ca23.jpg'
  },
  {
    id: '8',
    name: 'Cozy Bean',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/b0/29/43/b02943bdf573637c46ce9a674d091936.jpg'
  },
  {
    id: '9',
    name: 'Red Velvet Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/dd/2c/06/dd2c0656a31d1bf32984d7aca0f61d97.jpg'
  },
  {
    id: '10',
    name: 'Mango Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/5d/3b/c5/5d3bc528a93b06a2ec76d8ae35f3fed0.jpg'
  },
  {
    id: '11',
    name: 'Vanilla Bread',
    price: '35.99',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/4d/f4/fe/4df4fe9d1b9870e9999ce12976294e37.jpg'
  },
  {
    id: '12',
    name: 'Strawberry Tiramisu',
    price: '50.00',
    qty: 1,
    img: 'https://i.pinimg.com/736x/3f/67/66/3f6766d49815f000f1c546de6b274b0b.jpg'
  },
  {
    id: '13',
    name: 'Sweet Aroma Coffee',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/70/14/ef/7014efa24c3596aef08006dc4c09f010.jpg'
  },
  {
    id: '14',
    name: 'Sunrise Café',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/88/2d/75/882d75d3879e8ef3327a4ecc2174a33a.jpg'
  },
  {
    id: '15',
    name: 'Strawberry Bread',
    price: '39.99',
    qty: 1,
    img: 'https://i.pinimg.com/736x/0e/56/a3/0e56a38ed423d12fdd48187be13b097c.jpg'
  },
  {
    id: '16',
    name: 'Matcha Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/78/e7/5f/78e75faea5e595c8c6be5518fee39266.jpg'
  },
  { 
    id: '17', 
    name: 'Golden Tiramisu', 
    price: '39.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/6c/b7/b1/6cb7b181b449f4961a118189ee5170fd.jpg' 
  },
  {
    id: '18', 
    name: 'Dreamy Tiramisu', 
    price: '39.99',
    qty: 1,
    img: 'https://i.pinimg.com/736x/a8/35/8e/a8358ee0acb2f4359b60c4353bf9058c.jpg' 
  },
  {
    id: '19', 
    name: 'Cloud Coffee House', 
    price: '5.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/90/30/bf/9030bf7f6442ab58e5d0dbca77af68be.jpg' 
  },
  { 
    id: '20', 
    name: 'Coconut Cake', 
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/ff/d0/82/ffd082809454164c639209f343e5bb48.jpg' 
  },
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