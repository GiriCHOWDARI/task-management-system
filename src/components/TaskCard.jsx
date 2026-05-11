import { useState } from 'react';

export default function TaskCard({
  task,
  onDelete,
  onUpdate,
}) {

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);
  const [status, setStatus] = useState(task.status);
  const [due, setDue] = useState(task.due);

  const handleUpdate = () => {

    onUpdate(task.id, {
      title,
      priority,
      status,
      due,
    });

    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">

      {isEditing ? (

        <div className="space-y-4">

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="date"
            value={due}
            onChange={(e) => setDue(e.target.value)}
            className="w-full border rounded-xl px-4 py-3"
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border rounded-xl px-4 py-3"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border rounded-xl px-4 py-3"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-4 py-2 rounded-xl"
          >
            Save
          </button>

        </div>

      ) : (

        <>
          <div className="flex justify-between items-start">

            <div>

              <h2 className="text-2xl font-bold">
                {task.title}
              </h2>

              <p className="text-gray-500 mt-2">
                Due: {task.due}
              </p>

            </div>

            <span className="bg-gray-200 px-4 py-2 rounded-xl">
              {task.priority}
            </span>

          </div>

          <div className="mt-6 flex justify-between items-center">

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl">
              {task.status}
            </span>

            <div className="flex gap-3">

              <button
                onClick={() => setIsEditing(true)}
                className="bg-black text-white px-4 py-2 rounded-xl"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(task.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>
        </>

      )}

    </div>
  );
}