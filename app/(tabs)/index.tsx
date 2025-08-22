import { Checkbox } from "expo-checkbox";
import { ScrollView, TextInput, TouchableOpacity } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";

export default function HomeScreen() {
  const [currentText, setCurrentText] = useState("");
  const todos = useQuery(api.functions.getAllTodos);
  const remaining = todos?.filter((t) => !t.done).length ?? 0;

  const createTodo = useMutation(api.functions.createTodo);
  const completeTodo = useMutation(api.functions.completeTodo);
  const deleteTodo = useMutation(api.functions.deleteTodo);

  return (
    <ScrollView
      contentContainerStyle={{ alignItems: "stretch" }}
      className="w-full px-8 py-16 md:mx-auto md:max-w-md"
    >
      <ThemedText type="title" className="mb-2">
        Tasks
      </ThemedText>
      <ThemedText className="mb-8">{`${remaining} of ${todos?.length ?? 0} remaining`}</ThemedText>
      <ThemedView className="mb-4 flex-row gap-4">
        <TextInput
          className="ring-primary flex-1 rounded-md border border-gray-500/50 px-3 py-2 text-white outline-none focus:ring-2"
          placeholder="Add new task..."
          value={currentText}
          onChangeText={(text) => {
            setCurrentText(text);
          }}
        />
        <TouchableOpacity
          className="bg-primary w-fit items-center justify-center rounded-md px-4"
          onPress={() => {
            createTodo({ text: currentText });
            setCurrentText("");
          }}
        >
          <ThemedText className="text-2xl">+</ThemedText>
        </TouchableOpacity>
      </ThemedView>
      {todos === undefined || todos.length === 0 ? (
        <ThemedText className="text-center">No tasks yet. Add one above!</ThemedText>
      ) : (
        <ThemedView className="gap-2 rounded-lg border border-gray-500/50 p-4">
          {todos.map((todo) => (
            <ThemedView key={todo._id} className="flex-row items-center justify-between gap-4">
              <ThemedView className="flex-row items-center gap-2">
                <Checkbox
                  value={todo.done}
                  onValueChange={(done) => {
                    completeTodo({ id: todo._id, done });
                  }}
                />
                <ThemedText>{todo.text}</ThemedText>
              </ThemedView>
              <TouchableOpacity
                className="bg-destructive w-fit rounded-md px-4 py-1"
                onPress={() => {
                  deleteTodo({ id: todo._id });
                  setCurrentText("");
                }}
              >
                <ThemedText>Delete</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          ))}
        </ThemedView>
      )}
    </ScrollView>
  );
}
