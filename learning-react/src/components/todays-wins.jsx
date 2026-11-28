const tasks = [
  {
    id: '01',
    title: 'Sketch my dashboard',
    description: 'A home for all my little things',
    status: 'Done'
  },
  {
    id: '02',
    title: 'Learn interactivity and state',
    description: 'One concept, one small experiment',
    status: 'In progress'
  },
  {
    id: '03',
    title: 'Read a few pages',
    description: 'A quiet moment away from the screen',
    status: 'Later'
  }
]

export function TodaysWins() {
  return (
    <article className="wins-card">
      <div className="card-heading">
        <h2>Today's little wins</h2>
        <span className="progress">1 of 3 done</span>
      </div>

      <p className="wins-description">
        Keep it simple. Make a little room for progress.
      </p>

      <div className="task-list">
        {tasks.map(task => (
          <div className="task" key={task.id}>
            <span className="task-id">{task.id}</span>

            <div className="task-info">
              <h4>{task.title}</h4>
              <p>{task.description}</p>
            </div>

            <span className={`status ${task.status.toLowerCase().replace(' ', '-')}`}>
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </article>
  )
}