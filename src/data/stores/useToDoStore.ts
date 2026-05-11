import {create} from "zustand";
import {persist} from "zustand/middleware";
import {generateId} from "../helpers";

interface Task {
    id: string;
    title: string;
    createdAt: number;
    completed: boolean;
}

interface ToDoStore {
    tasks: Task[];
    createTask: (title: string) => void;
    updateTask: (id: string, title: string) => void;
    removeTask: (id: string) => void;
    toggleTask: (id: string) => void;
    moveTask: (activeId: string, overId: string) => void;
    filter: FilterType;
    setFilter: (filterType: FilterType) => void;
}

type FilterType = | "all" | "active" | "completed";


export const useToDoStore = create<ToDoStore>()(
    persist(
        (set, get) => ({
            tasks: [],
            createTask: (title) => {
                const {tasks} = get();
                const newTask = {
                    id: generateId(),
                    title,
                    createdAt: Date.now(),
                    completed: false,
                }

                set({
                    tasks: [newTask].concat(tasks),
                })
            },
            toggleTask: (id: string) => {
                const { tasks } = get();

                set({
                    tasks: tasks.map((task) =>
                        task.id === id
                            ? {
                                ...task,
                                completed: !task.completed,
                            }
                            : task
                    ),
                });
            },
            updateTask: (id: string, title: string) => {
                const {tasks} = get();
                set({
                    tasks: tasks.map((task) => ({
                        ...task,
                        title: task.id === id ? title : task.title,
                    }))
                })
            },
            removeTask: (id: string) => {
                const {tasks} = get();
                set({
                    tasks: tasks.filter((task) => task.id !== id)
                });
            },
            moveTask: (activeId: string, overId: string) => {
                const { tasks } = get();

                const oldIndex = tasks.findIndex(
                    (task) => task.id === activeId
                );

                const newIndex = tasks.findIndex(
                    (task) => task.id === overId
                );

                const updatedTasks = [...tasks];

                const [movedTask] = updatedTasks.splice(oldIndex, 1);

                updatedTasks.splice(newIndex, 0, movedTask);

                set({
                    tasks: updatedTasks,
                })
            },
            filter: "all",
            setFilter: (filter) => {
                set({
                    filter,
                })
            }
        }),
        {
            name: "todo-storage",
        }
    )
);

