import { useState } from "react";
import { Text, View } from "react-native";

export default function Index() {

  const [tasks, setTasks] = useState<string[]>([
    "Do Laundry",
    "Go to gym",
    "Walk dog",
  ]);

  function ToDoList({ tasks }: { tasks: string[] }) {
    return (
      <View>
        {tasks.map((task, index) => (
          <Text key={index}>{task}</Text>
        ))}
      </View>
    );
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ToDoList tasks={tasks}/>
    </View>
  );
}
