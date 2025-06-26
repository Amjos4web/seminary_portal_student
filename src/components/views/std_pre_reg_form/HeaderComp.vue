<template>
    <div class="logo-container">
        <div class="logo">
            <img src="/images/logo.png" alt="Logo">
        </div>
        <div class="logo-text">
            <router-link to="/" class="text-theme"> {{ appName }} </router-link>
        </div>
    </div>
</template>

<script setup>
import { defineComponent } from 'vue'
import { appName } from '@/utility'
defineComponent ({ name: "HeaderComp" });
</script>