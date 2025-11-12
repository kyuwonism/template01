import type { QTableColumn } from 'quasar';

/** 컬럼에서 참조할 행 타입(여기서도 정의해 두면 IDE 도움↑) */
export interface DormantMemberRow {
  memberNo: number;
  memberId: string;
  nickName: string;
  dormantDate: string;
  reactivationDate?: string;
}

/** 간단한 날짜 포매터 (YYYY-MM-DD만 보여주기) */
const toDate = (val?: string) => (val ? (val.length >= 10 ? val.slice(0, 10) : val) : '-');

export const dormantColumns: QTableColumn<DormantMemberRow>[] = [
  {
    name: 'memberNo',
    label: '회원번호',
    field: 'memberNo',
    align: 'center',
    sortable: true,
    format: (v) => String(v),
    headerClasses: 'text-bold',
  },
  {
    name: 'memberId',
    label: '아이디',
    field: 'memberId',
    align: 'center',
    sortable: true,
    headerClasses: 'text-bold',
  },
  {
    name: 'nickName',
    label: '닉네임',
    field: 'nickName',
    align: 'center',
    sortable: true,
    headerClasses: 'text-bold',
  },
  {
    name: 'dormantDate',
    label: '휴면 전환일',
    field: 'dormantDate',
    align: 'center',
    sortable: true,
    format: (v) => toDate(v),
    headerClasses: 'text-bold',
  },
  {
    name: 'reactivationDate',
    label: '휴면 해제일',
    field: 'reactivationDate',
    align: 'center',
    sortable: true,
    format: (v) => toDate(v),
    headerClasses: 'text-bold',
  },
];
