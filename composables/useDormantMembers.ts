import { ref, onMounted, watch } from 'vue';
import type { QTableProps } from 'quasar';

/** 휴면회원 한 행 타입 */
export interface DormantMemberRow {
  memberNo: number;
  memberId: string;
  nickName: string;
  dormantDate: string; // ISO 또는 'YYYY-MM-DD HH:mm:ss'
  reactivationDate?: string; // 해제 전이면 없을 수 있음
}

/** API 응답 타입(예시) */
interface DormantApiResponse {
  data: DormantMemberRow[];
  total: number;
}

export function useDormantMembers() {
  const rows = ref<DormantMemberRow[]>([]);
  const loading = ref(false);
  const error = ref<unknown | null>(null);

  // Quasar QTable 기본 페이지네이션 구조
  const pagination = ref<QTableProps['pagination']>({
    page: 1,
    rowsPerPage: 10,
    rowsNumber: 0,
    sortBy: undefined, // 예: 'dormantDate'
    descending: false,
  });

  /** 서버에서 데이터 가져오기 */
  const fetchDormantMembers = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await $fetch<DormantApiResponse>('/api/members/dormant', {
        params: {
          page: pagination.value.page,
          perPage: pagination.value.rowsPerPage,
          sortBy: pagination.value.sortBy,
          descending: pagination.value.descending,
        },
      });
      rows.value = res.data;
      pagination.value.rowsNumber = res.total;
    } catch (e) {
      error.value = e;
      rows.value = [];
      pagination.value.rowsNumber = 0;
    } finally {
      loading.value = false;
    }
  };

  /** 페이지 변경 */
  const setPage = (page: number) => {
    if (page !== pagination.value.page) {
      pagination.value.page = page;
    }
  };

  /** 페이지당 행수 변경 */
  const setRowsPerPage = (size: number) => {
    if (size !== pagination.value.rowsPerPage) {
      pagination.value.rowsPerPage = size;
      pagination.value.page = 1; // 첫 페이지로
    }
  };

  /** 정렬 변경 */
  const setSort = (sortBy?: string, descending = false) => {
    pagination.value.sortBy = sortBy;
    pagination.value.descending = descending;
    pagination.value.page = 1;
  };

  /** 수동 새로고침 */
  const refresh = () => fetchDormantMembers();

  // 페이지네이션/정렬 변화 시 자동 재조회
  watch(
    () => ({
      page: pagination.value.page,
      rowsPerPage: pagination.value.rowsPerPage,
      sortBy: pagination.value.sortBy,
      descending: pagination.value.descending,
    }),
    fetchDormantMembers,
    { deep: true },
  );

  // 최초 진입 시 조회
  onMounted(fetchDormantMembers);

  return {
    // state
    rows,
    loading,
    error,
    pagination,
    // actions
    fetchDormantMembers,
    refresh,
    setPage,
    setRowsPerPage,
    setSort,
  };
}
