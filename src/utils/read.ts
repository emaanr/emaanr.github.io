import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";
import { groupEntries } from "@utils/group";

export const undrafted = (post: CollectionEntry<"readPosts">) =>
  import.meta.env.PROD ? post.data.draft !== true : true;

export async function getReadContent(
  section?: "blog" | "notes" | "changelogs" | "devlogs"
) {
  const posts = await getCollection("readPosts");
  const groups = await getCollection("readGroups");

  return {
    posts: section
      ? posts.filter((post) => post.id.startsWith(`${section}/`))
      : posts,
    groups: section
      ? groups.filter((group) => group.id.startsWith(`${section}/`))
      : groups,
  };
}

export async function getReadPaths() {
  const { posts, groups } = await getReadContent();
  const grouped = groupEntries(posts.filter(undrafted), groups);

  const groupPaths = grouped
    .filter((e) => e.type === "group")
    .map((group) => ({
      params: { id: group.entry.id },
      props: {
        type: "group" as const,
        title: group.entry.data.title,
        posts: group.children.map((entry) => ({
          type: "post" as const,
          entry,
          updated: entry.data.updated,
        })),
      },
    }));

  const postPaths = posts.map((post) => ({
    params: { id: post.id },
    props: {
      type: "post" as const,
      post,
    },
  }));

  return [...groupPaths, ...postPaths];
}