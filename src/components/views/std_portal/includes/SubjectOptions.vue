<template>
  <option value="">Select Subject</option>
  <option v-for="subject in subjects" :key="subject.id" :value="subject.id">{{ subject.name }}</option>
</template>

<script setup>
import { defineComponent, defineProps } from 'vue';

defineComponent({ name: "SubjectOptions" })
defineProps({subjects:Object})
</script>