import { useTodo } from '../../contexts/TodoContext';
import AddTask from '../AddTask';
import TaskItem from '../TaskItem';
import './TaskList.css';

const TaskList = () => {
  const { tasks, selectedList, searchQuery } = useTodo();

  const filteredTasks = tasks.filter(task => {
    // Filter by selected list
    if (selectedList === 'my-day') {
      const today = new Date().toDateString();
      const taskDate = new Date(task.createdAt).toDateString();
      if (taskDate !== today) return false;
    } else if (selectedList === 'important') {
      if (!task.important) return false;
    } else if (selectedList === 'planned') {
      if (!task.dueDate) return false;
    } else if (selectedList !== 'tasks') {
      if (task.listId !== selectedList) return false;
    }

    // Filter by search query
    if (searchQuery) {
      return task.text.toLowerCase().includes(searchQuery.toLowerCase());
    }

    return true;
  });

  const completedTasks = filteredTasks.filter(task => task.completed);
  const activeTasks = filteredTasks.filter(task => !task.completed);

  return (
    <div className="task-list">
      <div className="task-list-content">
        <AddTask />
        
        {activeTasks.length === 0 && completedTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No tasks yet</h3>
            <p>Add a task to get started</p>
          </div>
        ) : (
          <>
            <div className="tasks-section">
              {activeTasks.map(task => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
            
            {completedTasks.length > 0 && (
              <div className="completed-section">
                <div className="section-header">
                  <span>Completed</span>
                  <span className="completed-count">{completedTasks.length}</span>
                </div>
                {completedTasks.map(task => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TaskList;