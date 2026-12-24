<template>
  <h1 tabindex="-1">เกี่ยวกับร้าน</h1>
  <p>ร้านของชุมชนผู้สูงวัยในจังหวัดสุพรรณบุรี สินค้าทุกชิ้นทำด้วยมือ</p>

  <h2>สินค้าของเรา</h2>
  <ul>
    <li v-for="p in products" :key="p.id">{{ p.title }}</li>
  </ul>

  <h2>เวลาเปิดร้าน</h2>
  <p>ทุกวัน 08:00–17:00 น.</p>
  <p>ซื้อครบ {{ FREE_SHIP }} บาท ส่งฟรี</p>
  <router-link class="btn" to="/products">ดูสินค้าทั้งหมด →</router-link>
</template>

<script setup>
import { products, FREE_SHIP } from '../store.js';
</script>