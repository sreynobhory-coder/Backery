<template>
  <section class="w-full">

    <!-- Hero -->
    <div class="bg-gradient-to-r from-red-950 to-orange-500 py-20 text-center text-white">
      <p class="uppercase tracking-[6px] text-sm mb-6 text-orange-100">
        ✦ Handcrafted With Love ✦
      </p>

      <h1 class="text-6xl md:text-8xl font-serif font-light mb-6">
        Our Menu
      </h1>

      <p class="text-orange-100 text-lg">
        Fresh & Delicious Every Day
      </p>
      
    </div>

    <!-- Buttons -->
    <div class="bg-white py-8">
      <div class="flex flex-wrap justify-center gap-4">

        <button
          @click="currentMenu = 'all'"
          :class="buttonClass('all')"
        >
          ✨ All Items
        </button>

        <button
          @click="currentMenu = 'cake'"
          :class="buttonClass('cake')"
        >
          🎂 Cakes
        </button>

        <button
          @click="currentMenu = 'bread'"
          :class="buttonClass('bread')"
        >
          🍞 Breads
        </button>

        <button
          @click="currentMenu = 'tiramisu'"
          :class="buttonClass('tiramisu')"
        >
          🍰 Tiramisu
        </button>

        <button
          @click="currentMenu = 'drink'"
          :class="buttonClass('drink')"
        >
          ☕ Drinks
        </button>

      </div>
    </div>

    <!-- Components -->

    <AllProducts v-if="currentMenu === 'all'" />

    <Cake v-if="currentMenu === 'cake'" />

    <Bread v-if="currentMenu === 'bread'" />

    <Tiramisu v-if="currentMenu === 'tiramisu'" />

    <Drink v-if="currentMenu === 'drink'" />

  </section>
</template>

<script setup>
import { ref } from 'vue'

import AllProducts from './AllProducts.vue'
import Cake from './Cake.vue'
import Bread from './Bread.vue'
import Tiramisu from './Tiramisu.vue'
import Drink from './Drink.vue'

const currentMenu = ref('all')

const buttonClass = (menu) => {
  return [
    'px-8 py-2 rounded-full font-semibold text-lg border duration-300 shadow-lg',

    currentMenu.value === menu
      ? 'bg-orange-800 text-white scale-105'
      : 'bg-white border-orange-200 hover:bg-orange-800 hover:text-white hover:scale-105'
  ]
}

</script>