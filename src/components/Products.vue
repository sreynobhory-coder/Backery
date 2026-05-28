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
    price: '55.55',
    qty: 1,
    img: 'https://i.pinimg.com/736x/7f/0e/22/7f0e220f3f3f74d464aa26e03bc69c0c.jpg'
  },
  {
    id: '2',
    name: 'Black Forest Cherry Gateau',
    price: '55.55',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/ca/f1/cb/caf1cbbb95e5f2f59f88a4f455f1b45a.jpg'
  },
  {
    id: '3',
    name: 'Sweet Aroma Coffee',
    price: '5.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/70/14/ef/7014efa24c3596aef08006dc4c09f010.jpg'
  },
  {
    id: '4',
    name: 'Chocolate Roll Bread',
    price: '45.99',
    qty: 1,
    img: 'https://i.pinimg.com/736x/a6/06/4b/a6064be720b78f83e35657231c6f964d.jpg'
  },
  {
    id: '5',
    name: 'Matcha Pistachio Mousse',
    price: '49.99',
    qty: 1,
    img: 'https://i.pinimg.com/736x/0c/b0/08/0cb0089f1ebdca6ec7ddc9c275e72e69.jpg'
  },
  {
    id: '7',
    name: 'Blueberry Bread',
    price: '42.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/38/2f/88/382f881408f067e1ec24236d6ec4e34c.jpg'
  },
  {
    id: '7',
    name: 'Strawberry Tiramisu',
    price: '50.00',
    qty: 1,
    img: 'https://i.pinimg.com/736x/3f/67/66/3f6766d49815f000f1c546de6b274b0b.jpg'
  },
  {
    id: '8',
    name: 'Red Velvet Cake',
    price: '50.00',
    qty: 1,
    img: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f'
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