import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [modal, setModal] = useState("standby");
  const [fruitsData, setFruitsData] = useState([]);
  const [newFruit, setNewFruit] = useState({
    name: "",
    type: "",
    price: "",
    stock: "",
  });
  const [updateFruit, setUpdateFruit] = useState({
    id: 0,
    name: "",
    type: "",
    price: "",
    stock: "",
  });
  console.log("fruits", updateFruit);
  
  const handleAddFruit = async (e) => {
    e.preventDefault();
    await fetch("https://localhost:7167/api/Fruits", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newFruit.name,
        type: newFruit.type,
        price: parseInt(newFruit.price),
        stock: parseInt(newFruit.stock),
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Fruit added:", data);
        alert("Fruit added successfully");
        setModal("standby");
        setNewFruit({ name: "", type: "", price: "", stock: "" });
        fetchFruits();
      })
      .catch((error) => {
        console.error("Error adding fruit:", error);
        alert("Failed to add fruit");
        setModal("standby");
      });
  };
  const handleUpdateFruit = async (e) => {
    e.preventDefault();
    await fetch(`https://localhost:7167/api/Fruits/${updateFruit.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: updateFruit.name,
        type: updateFruit.type,
        price: parseFloat(updateFruit.price),
        stock: parseInt(updateFruit.stock),
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Fruit updated:", data);
        alert("Fruit updated successfully");
        setModal("standby");
        setUpdateFruit({ name: "", type: "", price: "", stock: "" });
        fetchFruits();
      })
      .catch((error) => {
        console.error("Error adding fruit:", error);
        alert("Failed to add fruit");
        setModal("standby");
      });
  };
  const fetchFruits = async () => {
    try {
      await fetch("https://localhost:7167/api/Fruits")
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Failed to fetch fruits");
          }
        })
        .then((data) => {
          setFruitsData(data);
        });
    } catch (error) {
      console.error("Error in fetchFruits:", error);
    }
  };
  useEffect(() => {
    fetchFruits();
  }, []);
  return (
    <>
      <div className="w-screen h-screen flex justify-center items-center bg-[#DBDBDB]">
        <div className="h-[70vh] w-[65vw] bg-white p-2 rounded-md shadow">
          <div className="text-center">
            <span className="text-2xl font-semibold">Fruits Inventory</span>
          </div>
          <div>
            <button
              className="bg-blue-500 text-white px-2 py-1 rounded"
              onClick={() => setModal("add_fruit")}
            >
              Add Fruit
            </button>
            {modal === "add_fruit" && (
              <>
                <div className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[50] min-w-[20%] max-w-[90%] bg-white p-4 rounded shadow-lg">
                  <div className="bg-white rounded-md transition-all duration-300 ease-in-out">
                    <div className="flex flex-row items-center border-b p-2">
                      <span className="text-lg font-semibold">
                        Add New Fruit
                      </span>
                      <button
                        className="ml-auto text-red-500 hover:text-red-700"
                        onClick={() => setModal("standby")}
                      >
                        X
                      </button>
                    </div>
                    <div className="mt-4 flex flex-col items-center">
                      {["name", "type", "price", "stock"].map((field) => {
                        const placeholder =
                          field.charAt(0).toUpperCase() + field.slice(1);
                        return (
                          <div key={field} className="w-full mb-4">
                            <label className="block text-sm font-medium mb-1">
                              {placeholder}
                            </label>
                            <input
                              type={
                                field === "price" || field === "stock"
                                  ? "number"
                                  : "text"
                              }
                              placeholder={`Enter ${placeholder}`}
                              className="w-full px-2 py-1 border rounded"
                              onChange={(e) =>
                                setNewFruit({
                                  ...newFruit,
                                  [field]: e.target.value,
                                })
                              }
                            />
                          </div>
                        );
                      })}
                      <div className="flex items-center gap-4">
                        <button
                          className="bg-red-500 hover:bg-red-700 text-white px-2 py-1 rounded"
                          onClick={() => setModal("standby")}
                        >
                          Cancel
                        </button>
                        <button
                          className="bg-blue-500 hover:bg-blue-700 text-white px-2 py-1 rounded"
                          onClick={handleAddFruit}
                        >
                          Add Fruit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="fixed h-full w-full z-[21] top-0 left-0 bg-black opacity-50"
                  onClick={() => setModal("standby")}
                />
              </>
            )}
            {modal === "update_fruit" && (
              <>
                <div className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[50] min-w-[20%] max-w-[90%] bg-white p-4 rounded shadow-lg">
                  <div className="bg-white rounded-md transition-all duration-300 ease-in-out">
                    <div className="flex flex-row items-center border-b p-2">
                      <span className="text-lg font-semibold">
                        Update Fruit
                      </span>
                      <button
                        className="ml-auto text-red-500 hover:text-red-700"
                        onClick={() => setModal("standby")}
                      >
                        X
                      </button>
                    </div>
                    <div className="mt-4 flex flex-col items-center">
                      {["name", "type", "price", "stock"].map((field) => {
                        const placeholder =
                          field.charAt(0).toUpperCase() + field.slice(1);
                        return (
                          <div key={field} className="w-full mb-4">
                            <label className="block text-sm font-medium mb-1">
                              {placeholder}
                            </label>
                            <input
                              type={
                                field === "price" || field === "stock"
                                  ? "number"
                                  : "text"
                              }
                              placeholder={`Enter ${placeholder}`}
                              className="w-full px-2 py-1 border rounded"
                              onChange={(e) =>
                                setUpdateFruit({
                                  ...updateFruit,
                                  [field]: e.target.value,
                                })
                              }
                              defaultValue={updateFruit[field] || ""}
                            />
                          </div>
                        );
                      })}
                      <div className="flex items-center gap-4">
                        <button
                          className="bg-red-500 hover:bg-red-700 text-white px-2 py-1 rounded"
                          onClick={() => setModal("standby")}
                        >
                          Cancel
                        </button>
                        <button
                          className="bg-blue-500 hover:bg-blue-700 text-white px-2 py-1 rounded"
                          onClick={handleUpdateFruit}
                        >
                          Update Fruit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="fixed h-full w-full z-[21] top-0 left-0 bg-black opacity-50"
                  onClick={() => setModal(false)}
                />
              </>
            )}
          </div>
          <table className="w-full mt-6 border-collapse">
            <thead>
              <tr>
                {["Name", "Type", "Price", "Stock", "Action"].map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fruitsData?.map((fruit) => (
                <tr key={fruit.id} className="p-2">
                  <td className="p-2">{fruit.name}</td>
                  <td className="p-2">{fruit.type}</td>
                  <td className="p-2">{fruit.price}</td>
                  <td className="p-2">{fruit.stock}</td>
                  <td className="p-2">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                      onClick={() => {
                        setModal("update_fruit");
                        setUpdateFruit(fruit);
                      }}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
