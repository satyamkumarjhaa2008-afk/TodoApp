import React, { useEffect, useState } from "react";
import "./todo.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import writingIcon from "./assets/writing-svgrepo-com.svg";
import deleteIcon from "./assets/delete-svgrepo-com.svg";
import editIcon from "./assets/edit-text-bar-1372-svgrepo-com.svg";

const Todo = () => {
  const { todoname } = useParams();
  const navigate = useNavigate();

  const [filter, setFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);

  // ---------------- FETCH TODO ----------------
  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/todos/${todoname}`,
          {
            credentials: "include", // 🍪 cookie auth
          }
        );

        if (response.status === 401) {
          navigate("/login");
          return;
        }

        const data = await response.json();
        setTasks(data.tasks || []);
      } catch (err) {
        console.error("Error fetching todo:", err);
      }
    };

    fetchTodo();
  }, [todoname, navigate]);

  // ---------------- ADD / UPDATE TASK ----------------
  const saveFunction = async () => {
    if (!newTask.trim()) return;

    try {
      if (editingTaskId) {
        const response = await fetch(
          `http://localhost:3000/todos/${todoname}/tasks/${editingTaskId}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ name: newTask }),
          }
        );

        if (response.status === 401) {
          navigate("/login");
          return;
        }

        const updatedTask = await response.json();

        setTasks((prev) =>
          prev.map((task) =>
            task._id === editingTaskId ? updatedTask : task
          )
        );

        setEditingTaskId(null);
        setNewTask("");
        return;
      }

      const response = await fetch(
        `http://localhost:3000/todos/${todoname}/tasks`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ name: newTask }),
        }
      );

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      const createdTask = await response.json();
      setTasks((prev) => [...prev, createdTask]);
      setNewTask("");
    } catch (err) {
      console.error("Error saving task:", err);
    }
  };

  // ---------------- DELETE ----------------
  const deleteTask = async (taskId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/todos/${todoname}/tasks/${taskId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  // ---------------- EDIT ----------------
  const startEdit = (task) => {
    setNewTask(task.name);
    setEditingTaskId(task._id);
  };

  // ---------------- TOGGLE ----------------
  const toggleTask = async (taskId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/todos/${todoname}/tasks/${taskId}/toggle`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      const updatedTask = await response.json();

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId ? updatedTask : task
        )
      );
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  // ---------------- FILTER LOGIC ----------------
  const filteredTasks = tasks.filter((task) => {
    if (filter === "finished" && task.completed !== true) return false;
    if (filter === "unfinished" && task.completed !== false) return false;

    if (selectedDate) {
      const taskDate = new Date(Number(task._id))
        .toISOString()
        .slice(0, 10);
      return taskDate === selectedDate;
    }

    return true;
  });

  // ---------------- TASK CARD ----------------
  const TaskCard = ({ task }) => {
    const showTime = selectedDate !== "";

    const time = showTime
      ? new Date(Number(task._id)).toLocaleTimeString("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      : "";

    return (
      <div className="taskcard">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task._id)}
        />

        <label
          id="impo"
          className={`imp ${task.completed ? "done" : ""}`}
        >
          {task.name} {time && ` | ${time}`}
        </label>

        <img
          height="68%"
          src={editIcon}
          alt="edit"
          style={{ cursor: "pointer" }}
          onClick={() => startEdit(task)}
        />

        <img
          height="68%"
          src={deleteIcon}
          alt="delete"
          style={{ cursor: "pointer" }}
          onClick={() => deleteTask(task._id)}
        />
      </div>
    );
  };

  return (
    <div className="todocontainer">
      <div id="first" className="first">
        <div className="top">!Smart - Manage All Your Work Here</div>

        <div className="sectop">
          <span className="day">{todoname}</span>
          <Link to="/" state={{ openPopup: true }} className="back">
            Go Back
          </Link>
        </div>

        <div className="thirtop">
          <div className="addtask">
            {editingTaskId ? "Edit Task :" : "Add a Task :"}
          </div>
          <div className="maker2">
            <input
              id="inhere2"
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Enter task..."
            />
            <button id="saveme2" onClick={saveFunction}>
              {editingTaskId ? "Update" : "Save"}
            </button>
          </div>
        </div>

        <div className="fortop">
          <div className="lab">
            <div className="lab1">
              <input
                id="finish"
                type="checkbox"
                checked={filter === "finished"}
                onChange={() =>
                  setFilter((prev) =>
                    prev === "finished" ? "all" : "finished"
                  )
                }
              />
              <label htmlFor="finish">Show Finished</label>
            </div>

            <div className="lab2">
              <input
                id="unfinish"
                type="checkbox"
                checked={filter === "unfinished"}
                onChange={() =>
                  setFilter((prev) =>
                    prev === "unfinished" ? "all" : "unfinished"
                  )
                }
              />
              <label htmlFor="unfinish">Show Unfinished</label>
            </div>

            <input
              id="datefilter"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div id="bott" className="bott">
        <div className="bottop">
          <img height="100%" src={writingIcon} alt="" />
          <span className="yourtask">Your Tasks</span>
        </div>

        {filteredTasks.map((task) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default Todo;
