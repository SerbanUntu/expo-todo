import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getAllTodos = query({
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").collect();
    return todos;
  },
});

export const createTodo = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    const newTodoId = await ctx.db.insert("todos", { ...args, done: false });
    return newTodoId;
  },
});

export const completeTodo = mutation({
  args: { id: v.id("todos"), done: v.boolean() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { done: args.done });
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
