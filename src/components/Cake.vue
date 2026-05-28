<template>
  <section class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 select-none">

    <!-- Header -->
    <div class="text-center mb-10">

      <h1 class="text-3xl sm:text-4xl font-serif text-red-900 mb-2">
        Our Cakes Menu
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
    name: 'Strawberry Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/52/4d/ef/524defc13ad7fb010fb823b75e2d8b98.jpg'
  },
  {
    id: '4',
    name: 'Blueberry Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/22/ec/00/22ec00a9e1e80606a907d7941582a4ab.jpg'
  },
  {
    id: '5',
    name: 'Red Velvet Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/dd/2c/06/dd2c0656a31d1bf32984d7aca0f61d97.jpg'
  },
  {
    id: '6',
    name: 'Mango Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/5d/3b/c5/5d3bc528a93b06a2ec76d8ae35f3fed0.jpg'
  },
  {
    id: '7',
    name: 'Banana Cheesecake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/b7/86/2e/b7862ec87a7cfd92b220915a99390d0f.jpg'
  },
  {
    id: '8',
    name: 'Matcha Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/78/e7/5f/78e75faea5e595c8c6be5518fee39266.jpg'
  },
  {
    id: '9',
    name: 'Matcha Birthday Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/1e/93/2d/1e932dbab3528aa199e59cfc3d362ca8.jpg'
  },
  {
    id: '10',
    name: 'Coconut Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/ff/d0/82/ffd082809454164c639209f343e5bb48.jpg'
  },
  {
    id: '11',
    name: 'Coconut Cake',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/736x/c7/07/92/c70792c3c302813396a9048b4637c481.jpg'
  },
  {
    id: '12',
    name: 'Strawberry Cream Chiffon',
    price: '25.50',
    qty: 1,
    img: 'https://i.pinimg.com/1200x/75/c4/0f/75c40ff0e95d2afe0223f6764cdd4371.jpg'
  },
  { 
    id: '13', 
    name: 'Fruit Pistachio Mousse', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/56/3a/26/563a26bbd6bb14d783e901c80688a757.jpg' 
  }, 
  { 
    id: '14', 
    name: 'Simple Cake', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/cb/b4/f7/cbb4f7dd516d9adb33848f61d3e88eb3.jpg' 
  },
  { 
    id: '15', 
    name: 'Blueberry Cheesecake', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/8e/bc/08/8ebc08824cb48067436b0234cb6242ee.jpg' 
  }, 
  { 
    id: '16', 
    name: 'Blue Velvet Cake', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/e7/df/f6/e7dff6d274cf056a1a10108e4d43d8df.jpg' 
  },
  { 
    id: '17', 
    name: 'Rainbow Cake', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/736x/66/67/fb/6667fb1ab525c4797860d77ba65c1058.jpg' 
  }, 
  { 
    id: '18', 
    name: 'Honey Layer Cake', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/cf/1b/e3/cf1be3d918fee057c37d739061ccbeee.jpg' 
  }, 
  { 
    id: '19', 
    name: 'Strawberry Cream Chiffon', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/79/b6/cf/79b6cfa0e0635651654d0256ba3b4b8a.jpg' 
  }, 
  { 
    id: '20', 
    name: 'Coffee Cake', 
    price: '25.50', 
    qty: 1, 
    img: 'https://i.pinimg.com/1200x/64/c1/99/64c1991994e02a6588bc61d0c441c611.jpg' 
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