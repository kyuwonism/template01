import { ref, watch } from 'vue';

export function useMemberTable(paginationProp: any, emit: any) {
  const localPagination = ref({ ...paginationProp.value });

  watch(
    () => paginationProp.value,
    (val) => {
      localPagination.value = { ...val };
    },
    { deep: true, immediate: true },
  );

  // 페이지 변경 감지
  function onPageChange(newPage: number) {
    localPagination.value.page = newPage;
    emit('request', { pagination: localPagination.value });
  }

  return { localPagination, onPageChange };
}
