<template>
  <section class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 select-none">

    <!-- Header -->
    <div class="text-center mb-10">

      <h1 class="text-3xl sm:text-4xl font-serif text-red-900 mb-2">
        Our Tiramisus Menu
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
            Premium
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
    name: 'Premium Tiramisu',
    price: '55.55',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/bb/c7/36/bbc736e522957670c6fc49544efbde51.jpg'
  },
  {
    id: '2',
    name: 'Sweet Tiramisu',
    price: '55.55',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/2a/d9/b5/2ad9b53c44b47b6bf4bee6c3230d612b.jpg'
  },
  {
    id: '3',
    name: 'Homemade Tiramisu',
    price: '45.99',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/20/78/e2/2078e2b2ac071caa846cceec8680ea00.jpg'
  },
  {
    id: '4',
    name: 'Deluxe Tiramisu',
    price: '39.99',
    qty: 1,
    img: 'https://i.pinimg.com/736x/39/d3/04/39d304b07581d85d7bfbb3a4c6f74cec.jpg'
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
    name: 'Coffee Tiramisu',
    price: '42.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/29/05/57/29055792618bf836645d4c3d067ef46f.jpg'
  },
  {
    id: '8',
    name: 'Strawberry Tiramisu',
    price: '50.00',
    qty: 1,
    img: 'https://i.pinimg.com/736x/3f/67/66/3f6766d49815f000f1c546de6b274b0b.jpg'
  },
   { 
    id: '9', 
    name: 'Classic Tiramisu', 
    price: '55.55', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/93/d6/21/93d621aede4ef3260d3b78b6f874859c.jpg' 
  }, 
  { 
    id: '10', 
    name: 'Tiramisu Cake', 
    price: '55.55', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/67/71/78/67717830e6fd05ad8a70a3053b857e1e.jpg' 
  }, 
  { 
    id: '11', 
    name: 'Chocolate Fudge Cake', 
    price: '45.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/a6/5c/80/a65c800a54ee052f9b86709cf0bfda34.jpg' 
  }, 
  { id: '12', 
    name: 'Strawberry Cream Chiffon', 
    price: '39.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/5c/69/db/5c69db7b9b956abbc13abc2fcb3bbbc0.jpg' 
  }, 
  { 
    id: '13', 
    name: 'Mango Pistachio Mousse', 
    price: '49.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/e2/36/5e/e2365ebaa0f923589ed184f6f458dacd.jpg' 
  }, 
  { 
    id: '14', 
    name: 'Soft Layer Tiramisu', 
    price: '35.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/14/bd/89/14bd89c4b042c2f65f8ce4269838dff5.jpg' 
  }, 
  { 
    id: '15', 
    name: 'Cocoa Dust Tiramisu', 
    price: '42.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/a7/bc/af/a7bcaf98badf65fc5f82e8605e67580e.jpg' 
  }, 
  { 
    id: '16', 
    name: 'Fresh Cream Tiramisu', 
    price: '50.00', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/69/9f/87/699f87ea662bd2b30d61fd73b682424e.jpg' 
  },
  { 
    id: '17', 
    name: 'Espresso Tiramisu', 
    price: '55.55', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/fe/84/ae/fe84aeba7c24949d6066662e298de368.jpg' 
  }, 
  { 
    id: '18', 
    name: 'Royal Tiramisu', 
    price: '45.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/af/d4/ae/afd4ae1d66e7eaa6df12382620f40bb5.jpg' 
  }, 
  { 
    id: '19', 
    name: 'Golden Tiramisu', 
    price: '39.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/6c/b7/b1/6cb7b181b449f4961a118189ee5170fd.jpg' 
  }, 
  { 
    id: '20', 
    name: 'Dreamy Tiramisu', 
    price: '39.99', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/a8/35/8e/a8358ee0acb2f4359b60c4353bf9058c.jpg' 
  }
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