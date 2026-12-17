import * as z from "zod"

export const taskSchema = z.object({
    id: z.number(),
    title: z.string().min(1),
    completed: z.boolean(),
    priority: z.enum(["low", 'medium', "high"]),

    // regex: harus berbentuk 4 angka, strip, 2 angka, strip, 2 angka dan boleh null
    dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid").nullable(),
    description: z.string().max(500, "Maksimal 500 karakter").nullable(),
    categoryId: z.number().int().nullable(),
})

export const registerSchema = z.object({
    username: z.string().min(3),
    email: z.email(),
    password: z.string().min(8)
})

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1)
})

export const categorySchema = z.object({
    id: z.number(),
    name: z.string().trim().min(1, "Nama kategori wajib diisi").max(30, "Maksimal 30 karakter")
})

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8)
})

export const deleteAccountSchema = z.object({ password: z.string().min(1) })

export const subtaskSchema = z.object({
    id: z.number(),
    taskId: z.number(),
    title: z.string().trim().min(1).max(100),
    completed: z.boolean(),
})

export const createTaskSchema = taskSchema.omit({ id: true })
export const createCategorySchema = categorySchema.omit({ id: true })
export const createSubtaskSchema = subtaskSchema.pick({ title: true })


// title dan completed keduanya boleh dikirim sendiri-sendiri, tapi tidak boleh ada isian lain
export const updateSubtaskSchema = subtaskSchema.pick({ title: true, completed: true }).partial()

/* TYPE */
export type Task = z.infer<typeof taskSchema>
export type TaskWithProgress = Task & { subtaskCount: number, subtaskDone: number }
export type CreateTaskInput = z.infer<typeof createTaskSchema>

export type RegisterInput = z.infer<typeof registerSchema>
export type ChangePassword = z.infer<typeof changePasswordSchema>
export type DeleteAccount = z.infer<typeof deleteAccountSchema>

export type Category = z.infer<typeof categorySchema>

export type Subtask = z.infer<typeof subtaskSchema>
export type CreateSubtaskInput = z.infer<typeof createSubtaskSchema>