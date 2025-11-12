<template>
  <q-drawer
    v-model="localModel"
    show-if-above
    :width="220"
    :breakpoint="500"
    bordered
    :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-3'"
  >
    <q-scroll-area class="fit">
      <q-list>
        <template v-for="(item, idx) in items" :key="itemKey(item, idx)">
          <!-- 🔸 타이틀(헤더) -->
          <q-item-label
            v-if="item.type === 'title'"
            header
            class="text-weight-bold admin-side-menu-title"
          >
            {{ item.label }}
          </q-item-label>

          <!-- 🔸 링크 항목 -->
          <q-item
            class="admin-side-menu"
            v-else
            v-ripple
            clickable
            :to="item.to"
            :active="isActive(item)"
            exact
          >
            <!-- 아이콘 필요시 복원 -->
            <!-- <q-item-section v-if="item.icon" avatar>
              <q-icon :name="item.icon" />
            </q-item-section> -->
            <q-item-section>{{ item.label }}</q-item-section>
          </q-item>

          <q-separator v-if="item.type === 'link' && item.separator" spaced />
        </template>
      </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

interface MenuTitle {
  type: 'title';
  label: string;
}
interface MenuLink {
  type: 'link';
  label: string;
  to: string;
  icon?: string;
  separator?: boolean;
}
type MenuEntry = MenuTitle | MenuLink;

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    items: MenuEntry[];
    /** 외부에서 현재 경로를 넘길 수도 있고, 미전달 시 내부 useRoute()를 사용합니다 */
    currentPath?: string;
    /** 활성화 매칭 모드: exact(정확히 일치) | prefix(하위 경로 포함) */
    matchMode?: 'exact' | 'prefix';
  }>(),
  {
    modelValue: false,
    currentPath: undefined,
    matchMode: 'exact',
  },
);

const emit = defineEmits(['update:modelValue']);

const localModel = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v),
});

const route = useRoute();
const current = computed(() => (props.currentPath ?? route.path) || '/');

function norm(path: string) {
  return path.replace(/\/+$/, '') || '/';
}

function itemKey(item: MenuEntry, idx: number) {
  return item.type === 'link' ? item.to || idx : `title-${item.label}-${idx}`;
}

function isActive(item: MenuEntry) {
  if (item.type !== 'link' || !item.to) return false;

  const cur = norm(current.value);
  const target = norm(item.to);

  if (props.matchMode === 'prefix') {
    // /common 과 /common/..., 둘 다 활성화
    return cur === target || cur.startsWith(target + '/');
  }
  // 기본: 정확 매칭
  return cur === target;
}
</script>

<style scoped>
/* 필요 시 좌측 메뉴 스타일 보강 */
</style>
