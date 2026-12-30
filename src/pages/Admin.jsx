import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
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

function Admin({ foods }) {
  const { id: editingId } = useParams();
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  // Administrators can see every dish. Kitchen partners see their own.
  let visibleFoods = foods;
  if (currentUser?.role !== "admin") {
    visibleFoods = foods.filter((food) => food.sellerEmail === currentUser?.email);
  }
  const navigate = useNavigate();
  const [editingFood, setEditingFood] = useState(() => {
    if (!editingId) return null;
    return visibleFoods.find((food) => String(food.id) === String(editingId)) || null;
  });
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
      if (!visibleFoods.some((item) => item.id === editingFood.id)) {
        setMessage("You cannot edit this dish.");
        return;
      }
      dispatch(foodUpdated({ ...editingFood, ...food }));
      setMessage("Dish updated.");
    } else {
      dispatch(foodAdded({ ...food, sellerEmail: currentUser?.email }));
      setMessage("Dish added to the menu.");
    }
    setEditingFood(null);
    if (editingId) navigate("/menu/manage");
  };

  const handleDelete = (food) => {
    if (!visibleFoods.some((item) => item.id === food.id)) return;
    if (window.confirm(`Remove ${food.name} from the menu?`)) {
      dispatch(foodDeleted(food.id));
      setMessage("Dish removed from the menu.");
    }
  };

  if (editingId && !visibleFoods.some((food) => String(food.id) === editingId)) {
    return (
      <main className="page-shell empty-state">
        <h1>Dish unavailable</h1>
        <p>You can only edit dishes assigned to your kitchen.</p>
        <Link className="primary-link" to="/menu/manage">Back to menu management</Link>
      </main>
    );
  }

  return (
    <main className="page-shell dashboard-page premium-menu-management">
      <header className="page-heading">
        <div><p className="eyebrow">BiteBox administration</p><h1>Manage menu</h1></div>
        <button className="secondary-link" type="button" onClick={() => navigate("/")}>Back to menu</button>
      </header>
      <section className="account-panel premium-menu-form">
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
            {editingFood && <button className="secondary-link" type="button" onClick={() => editingId ? navigate("/menu/manage") : setEditingFood(null)}>Cancel</button>}
          </div>
        </form>
        {message && <p role="status">{message}</p>}
      </section>
      <section className="menu-section">
        <h2>Current dishes ({visibleFoods.length})</h2>
        <div className="premium-dish-list">
          {visibleFoods.map((food) => (
            <article className="premium-dish-row" key={food.id}>
              <span className="premium-dish-identity"><img src={food.image} alt="" onError={(event) => {event.currentTarget.style.visibility = "hidden";}}  loading="lazy" decoding="async" /><span><strong>{food.name}</strong><small>{food.category} · ₹{food.price}</small></span></span>
              <span className="premium-dish-actions">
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
