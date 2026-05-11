import React, {useEffect, useRef, useState} from "react"
import styles from "./index.module.scss"

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface InputTaskProps {
    id: string,
    title: string,
    onEdited: (id: string, title: string) => void;
    onRemoved: (id: string) => void;
    completed: boolean;
    onToggle: (id: string) => void;
}

export const InputTask: React.FC<InputTaskProps> = ({
                                                        id,
                                                        title,
                                                        onEdited,
                                                        onRemoved,
                                                        completed,
                                                        onToggle,
                                                    }) => {
    const [isEditMode, setIsEditMode] = useState(false);
    const [value, setValue] = useState(title)
    const editTitleInputRef = useRef<HTMLInputElement>(null);
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({
        id,
    });
    const style = {
        transform: CSS.Transform.toString(
            transform
        ),
        transition,
    };

    useEffect(() => {
        if (isEditMode) {
            editTitleInputRef?.current?.focus()
        }
    }, [isEditMode]);

    return (
        <div
            className={styles.inputTask}
            ref={setNodeRef}
            style={style}
        >
            <label className={styles.inputTaskLabel}>
                <input
                    type="checkbox"
                    disabled={isEditMode}
                    checked={completed}
                    className={styles.inputTaskCheckbox}
                    onChange={() => {
                        onToggle(id);
                    }}
                />
                {isEditMode ? (
                    <input
                        value={value}
                        ref={editTitleInputRef}
                        onChange={(e) => {
                            setValue(e.target.value);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                onEdited(id, value);
                                setIsEditMode(false);
                            }
                        }}
                        className={styles.inputTaskEditTitle}
                    />
                ) : (
                    <h3 className={styles.inputTaskTitle}>{title}</h3>
                )}
            </label>
            {isEditMode ? (
                <button
                    aria-label="Save Button"
                    className={styles.inputTaskSave}
                    onClick={() => {
                        onEdited(id, value);
                        setIsEditMode(false);
                    }}
                />
            ) : (
                <button
                    aria-label="Edit Button"
                    className={styles.inputTaskEdit}
                    onClick={() => {
                        setIsEditMode(true);
                    }}
                />
            )}
            <button
                aria-label="Remove Button"
                className={styles.inputTaskRemove}
                onClick={() => {
                    if (confirm("Are you sure?")) {
                        onRemoved(id);
                    }
                }}
            />
            <button
                className={styles.inputTaskDrag}
                aria-label="Drag Button"
                {...attributes}
                {...listeners}
            />
        </div>
    )
};