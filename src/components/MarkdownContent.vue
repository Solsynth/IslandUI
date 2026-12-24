<script setup lang="ts">
import { computed, type Component } from 'vue'

import { renderMarkdown, renderMarkdownSegments } from '../lib/markdown'
import type { MarkdownSegment } from '../lib/markdown'

const props = withDefaults(
  defineProps<{
    /** Markdown source rendered into formatted content. */
    content: string
    /**
     * Render a paragraph holding nothing but a Solar Network post link as an
     * inline post preview instead of a link. Off by default: feed cards and
     * reply previews render through this component, where a card inside a
     * card reads wrong.
     */
    embedPosts?: boolean
    /**
     * Component that renders a post preview. Receives the post id as a
     * `postId` prop. Without it, the post URL renders as a plain link so the
     * reference is not lost.
     */
    postEmbed?: Component
  }>(),
  { embedPosts: false, postEmbed: undefined },
)

const segments = computed<MarkdownSegment[]>(() =>
  props.embedPosts
    ? renderMarkdownSegments(props.content)
    : [{ type: 'html', html: renderMarkdown(props.content) }],
)

function postUrl(id: string): string {
  return `https://solian.app/posts/${id}`
}
</script>

<template>
  <div>
    <!--
      `contents` keeps each chunk's nodes as direct children of the prose
      container, so typography first/last-child rules still apply.
    -->
    <template v-for="(segment, index) in segments" :key="index">
      <component
        :is="postEmbed"
        v-if="segment.type === 'post' && postEmbed"
        :post-id="segment.id"
      />
      <p v-else-if="segment.type === 'post'">
        <a :href="postUrl(segment.id)">{{ postUrl(segment.id) }}</a>
      </p>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div v-else class="contents" v-html="segment.html" />
    </template>
  </div>
</template>
