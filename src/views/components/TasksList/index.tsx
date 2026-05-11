import React from "react";
import {DndContext, type DragEndEvent} from "@dnd-kit/core";
import {SortableContext, verticalListSortingStrategy} from "@dnd-kit/sortable";
import {InputTask} from "../InputTask";

interface Task {
    id: string;
    title: string;
    completed: boolean;
}

interface Props {
    tasks: Task[];
    moveTask: (activeId: string, overId: string) => void;
    onEdited: (id: string, title: string) => void;
    onRemoved: (id: string) => void;
    onToggle: (id: string) => void;
}

export const TasksList: React.FC<Props> = ({
                                               tasks,
                                               moveTask,
                                               onEdited,
                                               onRemoved,
                                               onToggle,
                                           }) => {
    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (!over) return;

        if (active.id !== over.id) {
            moveTask(
                String(active.id),
                String(over.id),
            );
        }
    }

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <SortableContext
                items={tasks.map((task) => task.id)}
                strategy={verticalListSortingStrategy}
            >
                {tasks.map(task => (
                    <InputTask
                        key={task.id}
                        id={task.id}
                        title={task.title}
                        completed={task.completed}
                        onToggle={onToggle}
                        onEdited={onEdited}
                        onRemoved={onRemoved}
                    />
                ))}
            </SortableContext>
        </DndContext>
    );
}