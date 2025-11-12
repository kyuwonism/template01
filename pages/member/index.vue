<template>
  <q-page padding>
    <AdminPageTitle :title="pageTitle" />
    <MemberSearchForm />
    <MemberTable
      title="회원 리스트"
      :rows="rows"
      :columns="memberColumns"
      :pagination="pagination"
      :loading="loading"
      :total="total"
      :count="count"
      :rows-per-page-options="[10, 20, 30, 40, 50]"
      @request="onRequest"
    />
  </q-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { memberColumns } from '~/composables/memberColumns';
import { useMembers } from '~/composables/useMembers';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '회원 목록';

const { rows, total, count, loading, pagination, fetchMembers, onRequest } = useMembers();

onMounted(fetchMembers);
</script>
