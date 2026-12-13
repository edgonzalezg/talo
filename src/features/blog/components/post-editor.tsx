"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useController, useForm } from "react-hook-form";
import { z } from "zod";
import { sampleNow } from "@/shared/lib/clock";
import { currentPerson } from "@/shared/lib/people";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Button } from "@/shared/ui/button";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { FormSelect } from "@/shared/ui/form-fields";
import { RichEditor } from "@/shared/ui/rich-editor";
import { SheetSection } from "@/shared/ui/sheet";
import { estimateReadMinutes } from "../model/store";
import type { BlogPost, PostStatus } from "../model/types";

const postSchema = z.object({
  title: z.string().trim().min(4, "Write a clear article title"),
  excerpt: z.string().trim().min(10, "Add a short summary"),
  category: z.string().trim().min(2, "Enter a category"),
  status: z.enum(["published", "draft", "archived"]),
  body: z.string().trim().min(10, "Write the article body"),
});

type PostFormValues = z.infer<typeof postSchema>;

const statusOptions: readonly { value: PostStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

interface PostEditorProps {
  post: BlogPost | null;
  onCancel: () => void;
  onSave: (post: BlogPost) => void;
}

/** Full-width article editor backed by React Hook Form, Zod and RichEditor. */
export function PostEditor({ post, onCancel, onSave }: PostEditorProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: post?.title ?? "",
      excerpt: post?.excerpt ?? "",
      category: post?.category ?? "Product",
      status: post?.status ?? "draft",
      body: post?.body ?? "## Introduction\n\n",
    },
  });

  const bodyField = useController({ control, name: "body" });

  const submit = handleSubmit((values) => {
    const slug = values.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    onSave({
      id: post?.id ?? `post-${crypto.randomUUID()}`,
      slug: slug || "article",
      title: values.title,
      excerpt: values.excerpt,
      category: values.category,
      author: post?.author ?? currentPerson.id,
      status: values.status,
      publishedAt: post?.publishedAt ?? format(sampleNow(), "yyyy-MM-dd"),
      readMinutes: estimateReadMinutes(values.body),
      body: values.body,
    });
  });

  return (
    <SheetSection className="space-y-5">
      <Breadcrumbs
        items={[
          { label: "Blog", onClick: onCancel },
          { label: post ? `Edit "${post.title}"` : "New article" },
        ]}
      />
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-[1fr_11rem_11rem]">
          <Field label="Title" required error={errors.title?.message}>
            <Input {...register("title")} placeholder="Clear headline" />
          </Field>
          <Field label="Category" required error={errors.category?.message}>
            <Input {...register("category")} placeholder="Design" />
          </Field>
          <FormSelect
            control={control}
            name="status"
            label="Status"
            required
            options={statusOptions}
          />
        </div>
        <Field label="Summary" required error={errors.excerpt?.message}>
          <Textarea
            {...register("excerpt")}
            placeholder="One or two sentences shown in the article list."
          />
        </Field>
        <Field
          label="Article body"
          customControl
          required
          error={bodyField.fieldState.error?.message}
        >
          <RichEditor
            label="Article body"
            value={bodyField.field.value}
            onChange={bodyField.field.onChange}
            minHeight="min-h-72"
          />
        </Field>
        <div className="flex justify-end gap-2 border-t border-line pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {post ? "Save changes" : "Save article"}
          </Button>
        </div>
      </form>
    </SheetSection>
  );
}
