<template>
    <div>
       <!-- Top Header -->
            <header class="top-header w-100 bg-white border-bottom shadow-sm p-3 d-flex justify-content-between align-items-center">
            <!-- Topbar -->
                <div class="d-flex justify-content-between align-items-center px-3 py-2">
                <div class="d-flex align-items-center gap-2 flex-grow-1">
                    <img src="/images/logo.png" alt="Logo" style="width: 30px; height: 30px;" />
                    <span class="fw-bold text-truncate">NBTS Admission Portal</span>
                </div>
                <button class="btn d-sm-none" @click="toggleSidebar">
                    <font-awesome-icon :icon="['fas', 'bars']" />
                </button>
                </div>



            <div class="container d-flex justify-content-end">
                <div class="d-flex align-items-center gap-3">
                <!-- Profile and Dropdown -->
               <!-- Profile (hidden on mobile, visible from sm and up) -->
                <div class="d-none d-sm-flex align-items-center gap-2 position-relative">
                <img
                    :src="user?.passport ? user.passport + '?t=' + Date.now() : '/images/avatar.png'"
                    class="rounded-circle border"
                    style="width: 45px; height: 45px; object-fit: cover;"
                    alt="Profile"
                />
                <div class="d-flex flex-column text-end gap-3" :style="{marginLeft: '10px'}">
                    <span class="fw-bold"> {{ user.last_name  }} {{ user.first_name  }}</span>
                    <small class="text-muted">{{ user.app_no ? user.app_no : stdAppNo }}</small>
                </div>
                </div>

                </div>

            </div>
            
            </header>
    </div>
</template>

<script setup>

import { defineComponent, defineProps } from 'vue'

defineComponent ({ name: "TopNav" });

defineProps({
    showDropdown: Boolean,
    user: Object,
    stdAppNo: String,
    toggleSidebar: Function
})
</script>