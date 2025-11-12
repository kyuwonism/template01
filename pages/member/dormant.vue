<template>
  <q-page padding>
    <AdminPageTitle :title="pageTitle" />
    <MemberSleepMemberSearchForm />
    <MemberTable
      title="휴면 회원 리스트"
      :rows="rows"
      :columns="dormantColumns"
      :pagination="pagination"
      :loading="loading"
    />
  </q-page>
</template>

<script setup lang="ts">
import { useDormantMembers } from '~/composables/useDormantMembers';
import { dormantColumns } from '~/composables/dormantMemberColumns';
import { useRoute } from 'vue-router';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '휴면 회원 관리';
const { rows, pagination, loading } = useDormantMembers();
</script>

<style scoped></style>
