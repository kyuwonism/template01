import { ref } from 'vue';

export function useMembers() {
  const rows = ref<any[]>([]);
  const total = ref(0);
  const count = ref(0);
  const loading = ref(false);

  const pagination = ref({
    page: 1,
    rowsPerPage: 10,
    rowsNumber: 0,
  });

  // ✅ 메인 API 호출
  async function fetchMembers() {
    try {
      loading.value = true;
      const res = await $fetch('/api/members', {
        query: {
          page: pagination.value.page,
          limit: pagination.value.rowsPerPage,
        },
      });
      rows.value = res.items ?? [];
      total.value = res.total ?? 0;
      count.value = res.count ?? 0;
      pagination.value.rowsNumber = res.total ?? 0;
    } catch (err) {
      console.error('❌ 회원 데이터 불러오기 실패:', err);
    } finally {
      loading.value = false;
    }
  }

  // ✅ QTable에서 request 이벤트 발생 시 호출
  function onRequest(props: any) {
    // pagination.value = props.pagination;

    pagination.value.page = props.pagination.page
    pagination.value.rowsPerPage = props.pagination.rowsPerPage

    fetchMembers();
  }

  // ✅ 선택된 행 라벨
  function selectedRowsLabel(selected: any[]) {
    return `${selected.length}명 선택됨`;
  }

  return {
    rows,
    total,
    count,
    loading,
    pagination,
    fetchMembers,
    onRequest,
    selectedRowsLabel,
  };
}
