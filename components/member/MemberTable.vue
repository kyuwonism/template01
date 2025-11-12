<template>
  <div class="q-pa-md">
    <q-table
      flat
      bordered
      dense
      separator="cell"
      row-key="memberNo"
      table-class="table-rows"
      :rows="rows"
      :columns="columns"
      :loading="loading"
      v-model:pagination="localPagination"
      @request="emit('request', { pagination: localPagination })"
      hide-bottom
    />

    <div class="q-mt-md flex justify-center">
      <q-pagination
        v-model="localPagination.page"
        :max="pagesNumber"
        max-pages="7"
        boundary-numbers
        color="black"
        size="md"
        @update:model-value="onPageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useMemberTable } from '~/composables/useMemberTable';

const props = defineProps({
  rows: Array,
  columns: Array,
  loading: Boolean,
  pagination: Object,
});
const emit = defineEmits(['request']);

const { localPagination, onPageChange } = useMemberTable(props.pagination, emit);

const pagesNumber = computed(() =>
  Math.ceil((props.pagination?.rowsNumber || 0) / (props.pagination?.rowsPerPage || 10)),
);
</script>
