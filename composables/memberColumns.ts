import type { QTableColumn } from 'quasar';

/** 회원 테이블에서 사용하는 행(Row) 타입 정의 */
export interface MemberRow {
  memberNo: number;
  memberId: string;
  nickName: string;
  memberName: string;
  memberLevel?: string;
  entryDate: string;
  lastLoginDate: string;
}

/** 날짜 포맷 간단 처리용 함수 */
const formatDate = (val?: string) => (val ? (val.length >= 10 ? val.slice(0, 10) : val) : '-');

/** Quasar QTable용 컬럼 정의 */
export const memberColumns: QTableColumn<MemberRow>[] = [
  {
    name: 'memberNo',
    label: '회원번호',
    field: 'memberNo',
    align: 'center',
    headerClasses: 'text-bold center width-xs',
    format: (v) => String(v),
  },
  {
    name: 'memberId',
    label: '아이디',
    field: 'memberId',
    align: 'center',
    headerClasses: 'width-lg',
  },
  {
    name: 'nickName',
    label: '닉네임',
    field: 'nickName',
    align: 'center',
    headerClasses: 'width-lg',
  },
  {
    name: 'memberName',
    label: '이름',
    field: 'memberName',
    align: 'center',
    headerClasses: 'width-lg',
  },
  {
    name: 'memberLevel',
    label: '레벨',
    field: 'memberLevel',
    align: 'center',
    headerClasses: 'width-xs',
  },
  {
    name: 'entryDate',
    label: '가입일',
    field: 'entryDate',
    align: 'center',
    format: (v) => formatDate(v),
    headerClasses: 'text-bold',
  },
  {
    name: 'lastLoginDate',
    label: '최종 로그인',
    field: 'lastLoginDate',
    align: 'center',
    format: (v) => formatDate(v),
    headerClasses: 'text-bold',
  },
  {
    name: 'modify',
    label: '수정',
    field: 'modify',
    align: 'center',
    headerClasses: 'text-bold',
  },
];
