<template>
  <q-page padding>
    <AdminPageTitle :title="pageTitle" />
    <MemberCancelMembershipSearchForm />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '탈퇴 회원 관리';
</script>

<style scoped></style>
