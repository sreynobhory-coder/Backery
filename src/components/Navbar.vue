<template>
  <nav class="w-full flex justify-between items-center px-4 md:px-8 lg:px-24 py-6 bg-yellow-50 sticky top-0 z-50 select-none">

    <!-- Logo -->
    <div class="flex items-center">
      <i class="bi bi-cake2 text-4xl text-red-400"></i>

      <div class="ml-2">
        <h1 class="text-2xl font-serif text-red-900">
          Sweet Bakery
        </h1>
        <p class="text-xs text-center text-red-900">
          Fresh & Delicious
        </p>
      </div>
    </div>

    <!-- Desktop Menu -->
    <ul class="hidden md:flex items-center gap-2">

      <router-link
        to="/"
        class="px-4 py-2 text-red-900 rounded-full hover:bg-orange-800 hover:text-white duration-300"
      >
        Home
      </router-link>

      <router-link
        to="/Menu"
        class="px-4 py-2 text-red-900 rounded-full hover:bg-orange-800 hover:text-white duration-300"
      >
        Menu
      </router-link>

      <router-link
        to="/AboutUs"
        class="px-4 py-2 text-red-900 rounded-full hover:bg-orange-800 hover:text-white duration-300"
      >
        About Us
      </router-link>

      <router-link
        to="/Contact"
        class="px-4 py-2 text-red-900 rounded-full hover:bg-orange-800 hover:text-white duration-300"
      >
        Contact
      </router-link>

    </ul>

    <!-- Right Side -->
    <div class="hidden md:flex items-center gap-4">

      <!-- Search -->
      <div class="flex items-center bg-red-200 px-3 py-1 rounded-full border-2 border-red-200 hover:border-red-400">
        <input
          v-model="search"
          type="text"
          placeholder="Search..."
          class="w-40 bg-transparent text-sm focus:outline-none"
        />

        <i class="bi bi-search-heart text-red-900"></i>
      </div>

      <!-- Cart -->
      <i class="text-xl bi bi-cart3 text-red-900 cursor-pointer"></i>

     

    </div>

    <!-- Mobile Menu Button -->
    <button
      @click="showSidebar = true"
      class="md:hidden text-3xl text-red-900"
    >
      <i class="bi bi-list"></i>
    </button>

  </nav>

  <!-- Sidebar -->
  <div
    v-if="showSidebar"
    class="fixed top-0 left-0 w-72 h-screen bg-red-950 text-white z-50"
  >

    <!-- Header -->
    <div class="flex justify-between items-center p-5 border-b border-red-800">
      <h2 class="text-2xl font-serif text-orange-300">
        Sweet Bakery
      </h2>

      <button
        @click="showSidebar = false"
        class="text-3xl"
      >
        ✕
      </button>
    </div>

    <!-- Menu -->
    <ul class="flex flex-col p-5 space-y-4">

      <router-link to="/" class="hover:text-orange-300">
        Home
      </router-link>

      <router-link to="/Menu" class="hover:text-orange-300">
        Menu
      </router-link>

      <router-link to="/AboutUs" class="hover:text-orange-300">
        About Us
      </router-link>

      <router-link to="/Contact" class="hover:text-orange-300">
        Contact
      </router-link>

    </ul>

  </div>
</template>

<script setup>
import { ref } from "vue"

const showSidebar = ref(false)
const search = ref("")
</script>