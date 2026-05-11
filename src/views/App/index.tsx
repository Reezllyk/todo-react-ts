import React from "react"
import {useToDoStore} from "../../data/stores/useToDoStore";
import styles from "./index.module.scss"
import {InputPlus} from "../components/InputPlus";
import {TasksList} from "../components/TasksList";


export const App: React.FC = () => {
    const tasks = useToDoStore(state => state.tasks);
    const createTask = useToDoStore(state => state.createTask);
    const updateTask = useToDoStore(state => state.updateTask);
    const removeTask = useToDoStore(state => state.removeTask);
    const toggleTask = useToDoStore(state => state.toggleTask);
    const moveTask = useToDoStore(state => state.moveTask);
    const filter = useToDoStore(state => state.filter);
    const setFilter = useToDoStore(state => state.setFilter);

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const progress = totalTasks === 0 ? 0 :(completedTasks / totalTasks) * 100;

    const filteredTasks = tasks.filter((task) => {
        if (filter === "active") {
            return !task.completed;
        }

        if (filter === "completed") {
            return task.completed;
        }

        return true;
    });

    return (
        <>
            <div className={styles.particles} />
            <article className={styles.article}>
                <h1 className={styles.articleTitle}>To Do App</h1>
                <section className={styles.articleSection}>
                    <InputPlus
                        onAdd={(title) => {
                            if (title) {
                                createTask(title)
                            }
                        }}
                    />
                </section>
                <p className={styles.articleCounter}>
                    { totalTasks } tasks • { completedTasks } completed
                </p>
                <div className={styles.progress}>
                    <div
                        className={styles.progressFill}
                        style={{
                            width: `${progress}%`,
                        }}
                    />
                </div>
                <div className={styles.filters}>
                    <button
                        className={filter === "all" ? styles.filterActive : styles.filter}
                        onClick={() => setFilter("all")}
                    >
                        All
                    </button>
                    <button
                        className={filter === "active" ? styles.filterActive : styles.filter}
                        onClick={() => setFilter("active")}
                    >
                        Active
                    </button>
                    <button
                        className={filter === "completed" ? styles.filterActive : styles.filter}
                        onClick={() => setFilter("completed")}
                    >
                        Completed
                    </button>
                </div>
                <section className={styles.articleSection}>
                    {!tasks.length && (
                        <p className={styles.articleText}>Create your first task.</p>
                    )}
                    <TasksList
                        tasks={filteredTasks}
                        moveTask={moveTask}
                        onToggle={toggleTask}
                        onEdited={updateTask}
                        onRemoved={removeTask}
                    />
                </section>
            </article>
        </>

    )
}