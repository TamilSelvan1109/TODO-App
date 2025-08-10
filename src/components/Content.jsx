import React, { useState } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import { FiEdit } from "react-icons/fi";
import { IoMdAddCircleOutline } from "react-icons/io";
import { IoSaveOutline } from "react-icons/io5";
import "../App.css";

const Content = () => {
  let [tasks, setTasks] = useState([
    { id: 1, task: "React", checked: true },
    { id: 2, task: "Backend", checked: true },
    { id: 3, task: "Frontend", checked: false },
  ]);

  let [newTask, setNewTask] = useState("");
  let [isEditing, setIsEditing] = useState(false);
  let [currentId, setCurrentId] = useState(null);

  const handleChecked = (id) => {
    let newTasklist = tasks.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setTasks(newTasklist);
  };

  const handleDelete = (id) => {
    let newTasklist = tasks
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id: index + 1 };
      });
    setTasks(newTasklist);
  };

  const handleAdd = () => {
    if (!newTask) {
      alert("Enter the New Task and Press Add!");
    } else if (!isEditing) {
      setTasks([
        ...tasks,
        { id: tasks.length + 1, task: newTask, checked: false },
      ]);
      setNewTask("");
    } else {
      let newTasklist = tasks.map((item) =>
        item.id === currentId ? { ...item, task: newTask } : item
      );
      setTasks(newTasklist);
      setIsEditing(false);
      setCurrentId(null);
      setNewTask("");
    }
  };

  const handleUpdate = (id) => {
    setIsEditing(true);
    setCurrentId(id);
    let oldtask = tasks.find((task) => task.id === id);
    setNewTask(oldtask.task);
  };

  return (
    <main>
      <div className="inputField">
        <input
          type="text"
          id="taskinput"
          placeholder="Enter the task"
          value={newTask}
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
        />
        <button
          onClick={() => {
            handleAdd();
          }}
          id="mainBtn"
        >
          {isEditing ? (
            <>
              {" "}
              Save <IoSaveOutline />{" "}
            </>
          ) : (
            <>
              Add <IoMdAddCircleOutline />
            </>
          )}
        </button>
      </div>
      {tasks.length > 0 ? (
        <table>
          <tbody>
            {tasks.map((item) => {
              return (
                <tr key={item.id} className="tasklist">
                  <td>
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => {
                        handleChecked(item.id);
                      }}
                    />
                  </td>
                  <td>
                    <label>{item.task}</label>
                  </td>
                  <td>
                    <FiEdit
                      role="button"
                      tabIndex={0}
                      id="editBtn"
                      onClick={() => {
                        handleUpdate(item.id);
                      }}
                    />
                  </td>
                  <td>
                    <FaDeleteLeft
                      tabIndex={0}
                      role="button"
                      id="deleteBtn"
                      onClick={() => {
                        handleDelete(item.id);
                      }}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <marquee behavior="" direction="">
          <h3 id="noTasks">No Tasks in List!</h3>
        </marquee>
      )}
    </main>
  );
};

export default Content;
