import type { CollectionEntry } from "astro:content";

type PostEntry = CollectionEntry<"readPosts">;
type GroupEntry = CollectionEntry<"readGroups">;

export type Post = {
  type: "post";
  entry: PostEntry;
  updated: Date;
};

export type Group = {
  type: "group";
  entry: GroupEntry;
  updated: Date;
  children: PostEntry[];
};

const parentId = (id: string) =>
  id.slice(0, id.lastIndexOf("/"));

const groupOrder = (
  children: PostEntry[],
  sort: GroupEntry["data"]["sort"]
) => {
  if (
    sort === "m" && children.some(({ data }) => data.order === undefined)
  ) {
    throw new Error("Missing Manual Ordering on Parent or Child");
  }

  return [...children].sort((a, b) => {
    if (sort === "m") {
      return a.data.order! - b.data.order!;
    }

    const field = sort === "c" ? "created" : "updated";
    return b.data[field].valueOf() - a.data[field].valueOf();
  });
};

export function groupEntries(
  posts: PostEntry[],
  groups: GroupEntry[],
  sort?: GroupEntry["data"]["sort"]
): (Post | Group)[] {
  const grouped: Group[] = [];

  for (const group of groups) {
    const children = posts.filter(
      post => parentId(post.id) === group.id
    );

    if (!children.length) continue;

    grouped.push({
      type: "group",
      entry: group,
      updated: new Date(
        Math.max(
          ...children.map(child => child.data.updated.valueOf())
        )
      ),
      children: groupOrder(children, sort ?? group.data.sort)
    });
  }

  const ungrouped: Post[] = posts
    .filter(post =>
      !groups.some(group => group.id === parentId(post.id))
    )
    .map(entry => ({
      type: "post",
      entry,
      updated: entry.data.updated
    }));

  return [...ungrouped, ...grouped].sort(
    (a, b) => b.updated.valueOf() - a.updated.valueOf()
  );
}