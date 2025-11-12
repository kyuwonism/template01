<template>
  <div>
    <q-layout view="hHh Lpr lff" class="shadow-2">
      <q-header :class="$q.dark.isActive ? 'bg-secondary' : 'bg-black'">
        <q-toolbar>
          <q-btn flat round dense icon="menu" @click="drawer = !drawer" />
          <q-toolbar-title class="q-pa-sm">
            <NuxtLink v-slot="{ navigate }" custom to="/">
              <span flat label="우왕좌왕" no-caps class="nav-btn cursor-pointer" @click="navigate"
                >우왕좌왕 관리자페이지</span
              >
            </NuxtLink>
          </q-toolbar-title>
        </q-toolbar>

        <!-- 동적 탭 렌더링 -->
        <q-tabs align="left">
          <q-route-tab
            v-for="tab in tabs"
            :key="tab.to"
            :to="tab.to"
            :label="tab.label"
            :exact="false"
          />
        </q-tabs>
      </q-header>

      <!-- 분리된 메뉴 컴포넌트 사용 -->
      <AdminSidebar v-model="drawer" :items="menuList" :current-path="route.path" />

      <q-page-container>
        <NuxtPage />
      </q-page-container>
    </q-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import AdminSidebar from '~/components/AdminSidebar.vue';

interface TabItem {
  label: string;
  to: string;
}

// 🟡 [1] 상단 탭 데이터 불러오는 함수 (나중에 $fetch로 대체)
async function fetchTabs(): Promise<TabItem[]> {
  // 실제 서비스에서는: return await $fetch('/api/admin/sections')
  return [
    { label: '기본설정', to: '/common' },
    { label: '회원', to: '/member' },
    { label: '게시판', to: '/board/board-list' },
    // { label: '디자인', to: '/design/banner-list' },
  ];
}

// 실제 서비스에선 $fetch로 교체
async function fetchSectionMenu(section: string) {
  const maps = {
    common: [
      { type: 'title', label: '기본설정' },
      { type: 'link', icon: 'tune', label: '기본정보', to: '/common' },
      { type: 'title', label: '경험치 설정' },
      { type: 'link', icon: 'palette', label: '경험치 지급 설정', to: '/common/ex-config' },
      { type: 'link', icon: 'settings', label: '레벨 설정', to: '/common/lv-config' },
      { type: 'title', label: '회원가입' },
      {
        type: 'link',
        icon: 'palette',
        label: '회원가입 정책관리(예정)',
        to: '/common/join-config',
      },
      {
        type: 'link',
        icon: 'palette',
        label: '회원가입 항목관리(예정)',
        to: '/common/join-item-config',
      },
      { type: 'title', label: 'SMS' },
      { type: 'link', icon: 'palette', label: 'SMS 설정(예정)', to: '/common/sms-config' },
      {
        type: 'link',
        icon: 'palette',
        label: '수신거부 설정(예정)',
        to: '/common/block-sms-config',
      },
      { type: 'title', label: '이메일' },
      {
        type: 'link',
        icon: 'palette',
        label: '전체 메일 발송 설정(예정)',
        to: '/common/bulk-email-config',
      },
      {
        type: 'link',
        icon: 'palette',
        label: '자동 메일 발송 설정(예정)',
        to: '/common/auto-email-config',
      },
    ],
    member: [
      { type: 'title', label: '회원 관리' },
      { type: 'link', icon: 'group', label: '회원목록', to: '/member' },
      { type: 'link', icon: 'group', label: '휴면 회원 관리', to: '/member/dormant' },
      {
        type: 'link',
        icon: 'assignment',
        label: '탈퇴 회원 관리',
        to: '/member/cancel-membership',
      },
      { type: 'title', label: '경험치 관리' },
      // { type: 'link', icon: 'group', label: '경험치 지급 / 차감 리스트', to: '/member/ex-list' },
      // { type: 'link', icon: 'group', label: '경험치 지급 / 차감', to: '/member/ex-config' },
      { type: 'title', label: '메일 관리' },
      // { type: 'link', icon: 'group', label: '이메일 발송 리스트', to: '/member/email-send-list' },
      // { type: 'link', icon: 'group', label: '전체 메일 발송', to: '/member/bulk-email-send' },
      // { type: 'link', icon: 'group', label: '개별 메일 발송', to: '/member/individual-email-send' },
      // { type: 'link', icon: 'loyalty', label: '포인트/마일리지', to: '/member/point' },
      // { type: 'link', icon: 'assessment', label: '통계', to: '/member/stat' },
    ],
    board: [
      { icon: 'forum', label: '게시판 목록', to: '/board/board-list' },
      { icon: 'edit', label: '게시판 생성', to: '/board/new' },
      { icon: 'comment', label: '댓글 관리', to: '/board/comments', separator: true },
      { icon: 'report', label: '신고 관리', to: '/board/report' },
    ],
  };
  return maps[section] || maps.common;
}

// 🟡 [3] 상태 선언
const drawer = ref(false);
const menuList = ref([]);
const tabs = ref<TabItem[]>([]);
const route = useRoute();

// 🟡 [4] 현재 section 계산
const section = computed(() => route.path.split('/').filter(Boolean)[0] || 'common');

// 🟡 [5] 탭 및 사이드 메뉴 초기 로드
const loadTabs = async () => {
  tabs.value = await fetchTabs();
};

const loadMenu = async () => {
  menuList.value = await fetchSectionMenu(section.value);
};

// 🟡 [6] 탭 및 메뉴 감시 및 로딩
watch(section, loadMenu, { immediate: true });
loadTabs(); // 탭은 앱 초기화 시 1회만
</script>

<style lang="scss" scoped>
.q-toolbar {
  background: #b4b4b4;
}

.q-tabs {
  background: #f6f6f6;
  color: #000000;
}
</style>
