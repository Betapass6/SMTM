import { z } from "zod";

const taskFields = {
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5000).nullable(),
  dueDate: z.coerce.date().nullable(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
};

export const createTaskSchema = z.object({
  title: taskFields.title,
  description: taskFields.description.optional(),
  dueDate: taskFields.dueDate.optional(),
  status: taskFields.status.optional(),
});

export const updateTaskSchema = z
  .object({
    title: taskFields.title.optional(),
    description: taskFields.description.optional(),
    dueDate: taskFields.dueDate.optional(),
    status: taskFields.status.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });
