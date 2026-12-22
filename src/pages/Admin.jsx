import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { foodAdded, foodDeleted, foodUpdated } from "../redux/foodsSlice.js";

const blankFood = {
  name: "",
  category: "",
  price: "",
  rating: "4.5",
  description: "",
  image: "",
  isVeg: false,
  isAvailable: true,
};

function Admin({ foods, editingId }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const visibleFoods = useMemo(
    () =>
      currentUser?.role === "admin"
        ? foods
        : foods.filter((food) => food.sellerEmail === currentUser?.email),
    [foods, currentUser?.email, currentUser?.role],
  );
  const navigate = useNavigate();
  const [editingFood, setEditingFood] = useState(() =>
    editingId
      ? visibleFoods.find((food) => String(food.id) === String(editingId)) ||
        null
      : null,
  );
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const food = {
      name: String(formData.get("name")).trim(),
      category: String(formData.get("category")).trim(),
      price: Number(formData.get("price")),
      rating: Number(formData.get("rating")),
      description: String(formData.get("description")).trim(),
      image: String(formData.get("image")).trim(),
      isVeg: formData.get("isVeg") === "on",
      isAvailable: formData.get("isAvailable") === "on",
    };

    if (editingFood) {
      dispatch(foodUpdated({ ...editingFood, ...food }));
      setMessage("Dish updated.");
    } else {
      dispatch(foodAdded({ ...food, sellerEmail: currentUser?.email }));
      setMessage("Dish added to the menu.");
    }
    setEditingFood(null);
  };

  const handleDelete = (food) => {
    if (window.confirm(`Remove ${food.name} from the menu?`)) {
      dispatch(foodDeleted(food.id));
      setMessage("Dish removed from the menu.");
    }
  };

  return (
    <main className="page-shell">
      <header className="page-heading">
        <div><p className="eyebrow">BiteBox administration</p><h1>Manage menu</h1></div>
        <button className="secondary-link" type="button" onClick={() => navigate("/")}>Back to menu</button>
      </header>
      <section className="account-panel">
        <h2>{editingFood ? "Edit dish" : "Add a dish"}</h2>
        <form className="account-form" key={editingFood?.id ?? "new-food"} onSubmit={handleSubmit}>
          <label>Name<input name="name" required defaultValue={editingFood?.name ?? blankFood.name} /></label>
          <label>Category<input name="category" required defaultValue={editingFood?.category ?? blankFood.category} /></label>
          <label>Price<input name="price" type="number" min="1" step="1" required defaultValue={editingFood?.price ?? blankFood.price} /></label>
          <label>Rating<input name="rating" type="number" min="0" max="5" step="0.1" required defaultValue={editingFood?.rating ?? blankFood.rating} /></label>
          <label>Image URL<input name="image" type="url" required defaultValue={editingFood?.image ?? blankFood.image} /></label>
          <label>Description<textarea name="description" rows="3" required defaultValue={editingFood?.description ?? blankFood.description} /></label>
          <label className="checkbox-label"><input name="isVeg" type="checkbox" defaultChecked={editingFood?.isVeg ?? blankFood.isVeg} /> Vegetarian</label>
          <label className="checkbox-label"><input name="isAvailable" type="checkbox" defaultChecked={editingFood?.isAvailable ?? blankFood.isAvailable} /> Available to order</label>
          <div className="d-flex gap-2">
            <button className="checkout-button" type="submit">{editingFood ? "Save changes" : "Add dish"}</button>
            {editingFood && <button className="secondary-link" type="button" onClick={() => setEditingFood(null)}>Cancel</button>}
          </div>
        </form>
        {message && <p role="status">{message}</p>}
      </section>
      <section className="menu-section">
        <h2>Current dishes ({visibleFoods.length})</h2>
        <div className="d-grid gap-2">
          {visibleFoods.map((food) => (
            <article className="profile-card d-flex flex-wrap justify-content-between align-items-center gap-2" key={food.id}>
              <span><strong>{food.name}</strong> · {food.category} · ₹{food.price}</span>
              <span className="d-flex gap-2">
                <button className="secondary-link" type="button" onClick={() => setEditingFood(food)}>Edit</button>
                <button className="secondary-link" type="button" onClick={() => handleDelete(food)}>Delete</button>
              </span>
            </article>
          ))}
          {visibleFoods.length === 0 && <p>No menu items are available.</p>}
        </div>
      </section>
    </main>
  );
}

export default Admin;
