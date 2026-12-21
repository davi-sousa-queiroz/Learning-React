import { useState } from "react"

const initialTasks = [
    { id: 1, name: 'Study React', completed: false },
    { id: 2, name: 'Practice JavaScript', completed: false },
    { id: 3, name: 'Read a book', completed: false }
]

const styles = {
    app: {
        width: '100%',
        maxWidth: '520px',
        padding: '32px',
        border: '1px solid #e8e5de',
        borderRadius: '20px',
        backgroundColor: '#ffffff',
        boxShadow: '0 18px 50px rgba(36, 35, 31, 0.1)'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '16px',
        marginBottom: '24px'
    },
    title: {
        margin: '0 0 6px',
        color: '#24231f',
        fontSize: '28px',
        letterSpacing: '-0.04em'
    },
    subtitle: {
        margin: 0,
        color: '#77746d',
        fontSize: '14px'
    },
    count: {
        flexShrink: 0,
        padding: '8px 12px',
        borderRadius: '999px',
        backgroundColor: '#eef2ff',
        color: '#4338ca',
        fontSize: '13px',
        fontWeight: 700
    },
    list: {
        display: 'grid',
        gap: '10px',
        margin: '0 0 24px',
        padding: 0,
        listStyle: 'none'
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        minHeight: '54px',
        padding: '12px 14px',
        border: '1px solid #eeece7',
        borderRadius: '12px',
        backgroundColor: '#fffefa'
    },
    taskLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        width: '100%',
        cursor: 'pointer'
    },
    checkbox: {
        width: '17px',
        height: '17px',
        margin: 0,
        accentColor: '#4f46e5',
        cursor: 'pointer'
    },
    form: {
        display: 'flex',
        gap: '10px'
    },
    input: {
        minWidth: 0,
        flex: 1,
        padding: '12px 14px',
        border: '1px solid #dedbd3',
        borderRadius: '10px',
        outlineColor: '#4f46e5',
        font: 'inherit'
    },
    button: {
        padding: '12px 17px',
        border: 0,
        borderRadius: '10px',
        backgroundColor: '#4f46e5',
        color: '#ffffff',
        font: 'inherit',
        fontWeight: 700,
        cursor: 'pointer'
    },
    empty: {
        margin: '0 0 24px',
        padding: '20px',
        border: '1px dashed #dedbd3',
        borderRadius: '12px',
        color: '#77746d',
        textAlign: 'center'
    }
}

export default function TaskManager() {
    const [task, setTask] = useState('')
    const [tasks, setTasks] = useState(initialTasks)

    function updateTask(event) {
        setTask(event.target.value)
    }

    function addTask() {
        const name = task.trim()
        if (!name) return

        setTasks(currentTasks => [
            ...currentTasks,
            {
                id: currentTasks.length
                    ? Math.max(...currentTasks.map(task => task.id)) + 1
                    : 1,
                name,
                completed: false
            }
        ])
        setTask('')
    }

    function toggleTask(taskId) {
        setTasks(currentTasks => currentTasks.map(task =>
            task.id === taskId
                ? { ...task, completed: !task.completed }
                : task
        ))
    }

    const completedCount = tasks.filter(task => task.completed).length

    return (
        <main style={styles.app}>
            <header style={styles.header}>
                <div>
                    <h1 style={styles.title}>Task Manager</h1>
                    <p style={styles.subtitle}>Small steps, steady progress.</p>
                </div>
                <span style={styles.count}>
                    {completedCount} / {tasks.length} done
                </span>
            </header>
            <DisplayTasks
                tasks={tasks}
                task={task}
                onTaskChange={updateTask}
                onAddTask={addTask}
                onToggleTask={toggleTask}
            />
        </main>
    )
}

function DisplayTasks({ tasks, task, onTaskChange, onAddTask, onToggleTask }) {
    return (
        <div>
            {tasks.length > 0 ? (
                <ul style={styles.list}>
                    {tasks.map(task => (
                        <li key={task.id} style={styles.item}>
                            <label style={styles.taskLabel}>
                                <input
                                    style={styles.checkbox}
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => onToggleTask(task.id)}
                                />
                                <span style={{
                                    color: task.completed ? '#96938b' : '#383730',
                                    textDecoration: task.completed ? 'line-through' : 'none'
                                }}>
                                    {task.name}
                                </span>
                            </label>
                        </li>
                    ))}
                </ul>
            ) : (
                <p style={styles.empty}>No tasks yet. Add one to get started.</p>
            )}

            <div style={styles.form}>
                <input
                    style={styles.input}
                    onChange={onTaskChange}
                    value={task}
                    placeholder="Add a new task..."
                    type="text"
                />
                <button style={styles.button} onClick={onAddTask}>Add Task</button>
            </div>
        </div>
    )
}