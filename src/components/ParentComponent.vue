<template>
  <Navbar v-model:search="search" />
  <Menu :search="search" />
</template>

<script setup>
import { ref } from "vue"
import Navbar from "./Navbar.vue"
import Menu from "./Menu.vue"

const search = ref("")
</script>