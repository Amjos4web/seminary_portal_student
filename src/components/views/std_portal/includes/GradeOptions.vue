<template>
  <option value="">Select Grade</option>
  <option v-for="grade in grades" :key="grade.id" :value="grade.id">{{ grade.name }}</option>
</template>

<script setup>
import { defineComponent, defineProps } from 'vue';

defineComponent({ name: "GradeOptions" })
defineProps({grades:Object})
</script>