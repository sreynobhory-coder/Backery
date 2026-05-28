<template>
  <section class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 select-none">

    <!-- Header -->
    <div class="text-center mb-10">

      <h1 class="text-3xl sm:text-4xl font-serif text-red-900 mb-2">
        Our Drinks Menu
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
            Fresh Drink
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
    name: 'Moon Coffee',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/81/72/60/81726082c6d0780cb89ef2d45a02684d.jpg'
  },
  {
    id: '2',
    name: 'Brown Bean Café',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/35/a8/05/35a80551f213566f18bee68bde815f77.jpg'
  },
  {
    id: '3',
    name: 'Morning Brew',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/47/2c/47/472c47b6dd468fad1f542c0e1c5c664e.jpg'
  },
  {
    id: '4',
    name: 'Sweet Aroma Coffee',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/70/14/ef/7014efa24c3596aef08006dc4c09f010.jpg'
  },
  {
    id: '5',
    name: 'Sunrise Café',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/88/2d/75/882d75d3879e8ef3327a4ecc2174a33a.jpg'
  },
  {
    id: '6',
    name: 'Golden Cup Coffee',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/63/88/dc/6388dcdadeccc89bbce38daf271837a5.jpg'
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
  { id: '9', name: 'Cloud Coffee House', price: '5.50', qty: 1, img: 'https://i.pinimg.com/1200x/90/30/bf/9030bf7f6442ab58e5d0dbca77af68be.jpg' }, 
  { id: '10', name: 'Latte Corner', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/88/d4/b5/88d4b53cde22374261b39a695647cf92.jpg' }, 
  { id: '11', name: 'Dream Café', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/4e/b7/67/4eb7676cc45e1b781dc59beac016bafb.jpg' }, 
  { id: '12', name: 'Urban Brew', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/d5/c2/30/d5c230f331e522f49834ebc4dbb57d79.jpg' }, 
  { id: '13', name: 'Happy Beans', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/97/78/f6/9778f60fd9a6627d15251c9fe54e5028.jpg' }, 
  { id: '14', name: 'Coffee Garden', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/b7/7b/88/b77b88ae47128076e3944c7be01058d1.jpg' }, 
  { id: '15', name: 'Velvet Café', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/c5/69/d3/c569d34e257bc496db9e74dffeb66a3e.jpg' }, 
  { id: '16', name: 'Aroma House', price: '5.50', qty: 1, img: 'https://i.pinimg.com/1200x/57/dc/1b/57dc1bc8364c7f54754786d0de94692e.jpg' },
  { id: '17', name: 'Fresh Cup Café', price: '5.50', qty: 1, img: 'https://i.pinimg.com/1200x/15/64/e0/1564e0b50862040029cc4270e2f70a12.jpg' }, 
  { id: '18', name: 'Star Bean Coffee', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/fc/5b/d2/fc5bd247edad734c2b75831c225c0665.jpg' }, 
  { id: '19', name: 'Honey Latte Café', price: '5.50', qty: 1, img: 'https://i.pinimg.com/1200x/98/5c/00/985c00b3f0173e1a55aad22ec214c6c3.jpg' }, 
  { id: '20', name: 'Riverside Coffee', price: '5.50', qty: 1, img: 'https://i.pinimg.com/736x/0f/0a/4f/0f0a4f02e88cb8a1a2397eff8ddb9b3e.jpg' }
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