export type SecondaryItem = { label: string; to: string; icon?: string }
export type PrimaryItem = {
  key: string; label: string; to: string; icon?: string; badge?: string; children?: SecondaryItem[]
}

export function useAdminMenu() {
  const primary: PrimaryItem[] = [
    {
      key: 'settings', label: '기본설정', to: '/settings', icon: 'tune',
      children: [
        { label: '쇼핑몰 설정', to: '/settings/shop', icon: 'settings' },
        { label: '운영 정책', to: '/settings/policy', icon: 'rule' },
      ],
    },
    {
      key: 'goods', label: '상품', to: '/goods', icon: 'inventory_2',
      children: [
        { label: '상품 리스트', to: '/goods/list', icon: 'format_list_bulleted' },
        { label: '상품 등록', to: '/goods/new', icon: 'add_box' },
        { label: '자주쓰는 옵션 관리', to: '/goods/option-templates', icon: 'tune' },
        { label: '상품 아이콘 관리', to: '/goods/icons', icon: 'emoji_emotions' },
        { label: '상품 필수정보 관리', to: '/goods/required', icon: 'assignment' },
        { label: '삭제 상품 관리', to: '/goods/trash', icon: 'delete' },
      ],
    },
    {
      key: 'orders', label: '주문/배송', to: '/orders', icon: 'local_shipping',
      children: [
        { label: '주문 현황', to: '/orders/status', icon: 'fact_check' },
        { label: '배송 관리', to: '/orders/delivery', icon: 'local_shipping' },
      ],
    },
    {
      key: 'members', label: '회원', to: '/members', icon: 'group',
      children: [
        { label: '회원 리스트', to: '/members/list', icon: 'list' },
        { label: '등급 관리', to: '/members/grade', icon: 'military_tech' },
      ],
    },
    {
      key: 'board', label: '게시판', to: '/board', icon: 'forum',
      children: [
        { label: '게시판 목록', to: '/board/list', icon: 'view_list' },
        { label: '신고 관리', to: '/board/report', icon: 'gavel' },
      ],
    },
    { key: 'promotion', label: '프로모션', to: '/promotion', icon: 'campaign',
      children: [
        { label: '쿠폰 관리', to: '/promotion/coupons', icon: 'confirmation_number' },
        { label: '이벤트 관리', to: '/promotion/events', icon: 'celebration' },
      ],
    },
    { key: 'design', label: '디자인', to: '/design', icon: 'palette', children: [] },
    { key: 'apps', label: '앱서비스', to: '/apps', icon: 'apps', children: [] },
    { key: 'addon', label: '부가서비스', to: '/addon', icon: 'extension', children: [] },
    { key: 'marketing', label: '마케팅', to: '/marketing', icon: 'trending_up', badge: 'New', children: [] },
    { key: 'mobile', label: '모바일샵', to: '/mobile', icon: 'phone_iphone', children: [] },
    { key: 'supplier', label: '공급사', to: '/supplier', icon: 'store', children: [] },
    { key: 'stats', label: '통계', to: '/stats', icon: 'insights', children: [] },
  ]
  return { primary }
}