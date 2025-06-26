<template>
    <div class="alert alert-info">
			<h4 class="alert-heading">Hello, {{ userData.last_name }} {{ userData.first_name }}</h4>
			<p>Welcome to NBTS Admission portal</p>
		</div>
</template>

<script setup>

import { defineComponent, defineProps } from 'vue'

defineComponent ({ name: "Welcomeata" });

defineProps({
    userData: Object
})
</script>