import { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';

import API from '../services/api';

export default function Dashboard() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('High');
  const [status, setStatus] = useState('Pending');
  const [due, setDue] = useState('');

  useEffect(() => {

    fetchTasks();

  }, []);

  const fetchTasks = async () => {

    try {

      const response = await API.get('/tasks');

      setTasks(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const createTask = async () => {

    try {

      await API.post('/tasks', {
        title,
        priority,
        status,
        due,
      });

      fetchTasks();

      setTitle('');
      setPriority('High');
      setStatus('Pending');
      setDue('');

    } catch (error) {

      console.log(error);

    }
  };

  const deleteTask = async (taskId) => {

    try {

      await API.delete(`/tasks/${taskId}`);

      fetchTasks();

    } catch (error) {

      console.log(error);

    }
  };

  const updateTask = async (taskId, updatedTask) => {

    try {

      await API.put(`/tasks/${taskId}`, updatedTask);

      fetchTasks();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <div className="p-6">

        {/* Create Task Form */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-8">

          <h2 className="text-3xl font-bold mb-6">
            Create Task
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="date"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className="border rounded-xl px-4 py-3"
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="border rounded-xl px-4 py-3"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border rounded-xl px-4 py-3"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

          </div>

          <button
            onClick={createTask}
            className="mt-6 bg-black text-white px-6 py-3 rounded-xl"
          >
            Create Task
          </button>

        </div>

        {/* Task List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ))}

        </div>

      </div>

    </div>
  );
}