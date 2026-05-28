<template>

  <Navbar/>
  <router-view></router-view>
  <Footer/>

</template>

<script setup>

import { ref } from 'vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
// import Home from './components/Home.vue'
// import Products from './components/AllProducts.vue'
// import AboutUs from './components/AboutUs.vue'
// import Contact from './components/Contact.vue'
// import CakeProducts from './components/Cake.vue'

</script>

<style>

</style>