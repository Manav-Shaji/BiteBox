import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { foodOrderPlaced } from "../redux/ordersSlice.js";
import { calculateFoodOrderTotals } from "../utils/checkout.js";

function createOrderId() {
  return `BB-${Date.now()}`;
}

function createOrderDate() {
  return new Date().toISOString();
}

function FoodCheckout({ cartItems, subtotal, onClearCart }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.user.currentUser);
  const foods = useSelector((state) => state.foods);
  const [formValues, setFormValues] = useState({
    fullName: currentUser?.name || "",
    phone: currentUser?.phone || "",
    address: currentUser?.address || "",
    deliveryInstructions: "",
    paymentMethod: "Cash on Delivery",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submissionStarted, setSubmissionStarted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const pricedCartItems = cartItems.map((item) => {
    const currentFood = foods.find((food) => food.id === item.id);
    return {
      ...item,
      price: currentFood?.price ?? item.price,
    };
  });
  const totals = calculateFoodOrderTotals(subtotal);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submissionStarted) {
      return;
    }
    const unavailableItem = cartItems.find((item) => {
      const currentFood = foods.find((food) => food.id === item.id);
      return !currentFood || !currentFood.isAvailable;
    });
    if (unavailableItem) {
      setSubmissionError(
        `${unavailableItem.name} is no longer available for ordering.`,
      );
      return;
    }

    const nextErrors = {
      fullName: formValues.fullName.trim()
        ? ""
        : "Enter the customer name.",
      phone: /^(?=.*\d)[0-9+\s-]{7,15}$/.test(formValues.phone.trim())
        ? ""
        : "Enter a valid phone number.",
      address: formValues.address.trim()
        ? ""
        : "Enter a delivery address.",
      paymentMethod: formValues.paymentMethod
        ? ""
        : "Select a payment option.",
    };
    setFieldErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setSubmissionStarted(true);
    const totalItems = cartItems.reduce(
      (sum, item) => sum + Number(item.quantity || 1),
      0,
    );
    const order = {
      id: createOrderId(),
      userEmail: currentUser?.email || "guest",
      date: createOrderDate(),
      items: pricedCartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        category: item.category,
      })),
      totalItems,
      totalAmount: totals.total,
      deliveryDetails: {
        fullName: formValues.fullName.trim(),
        phone: formValues.phone.trim(),
        address: formValues.address.trim(),
        deliveryInstructions: formValues.deliveryInstructions.trim(),
      },
      paymentMethod: formValues.paymentMethod,
    };
    dispatch(foodOrderPlaced(order));
    onClearCart();
    navigate(`/order-success/${encodeURIComponent(order.id)}`);
  };

  if (cartItems.length === 0) {
    return (
      <main className="page-shell empty-state">
        <h1>Nothing to check out</h1>
        <Link className="primary-link" to="/">Return to menu</Link>
      </main>
    );
  }

  return (
    <main className="page-shell checkout-page">
      <header className="page-heading">
        <p className="eyebrow">Final review</p>
        <h1>Food checkout</h1>
      </header>
      <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
        <div>
          <section className="checkout-form-panel">
            <h2>Delivery details</h2>
            <label>
              Full name
              <input
                name="fullName"
                value={formValues.fullName}
                onChange={handleInputChange}
                aria-invalid={Boolean(fieldErrors.fullName)}
              />
              {fieldErrors.fullName && (
                <small className="field-error" role="alert">
                  {fieldErrors.fullName}
                </small>
              )}
            </label>
            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                value={formValues.phone}
                onChange={handleInputChange}
                aria-invalid={Boolean(fieldErrors.phone)}
              />
              {fieldErrors.phone && (
                <small className="field-error" role="alert">
                  {fieldErrors.phone}
                </small>
              )}
            </label>
            <label>
              Delivery address
              <textarea
                name="address"
                rows="3"
                value={formValues.address}
                onChange={handleInputChange}
                aria-invalid={Boolean(fieldErrors.address)}
              />
              {fieldErrors.address && (
                <small className="field-error" role="alert">
                  {fieldErrors.address}
                </small>
              )}
            </label>
            <label>
              Delivery instructions
              <textarea
                name="deliveryInstructions"
                rows="2"
                value={formValues.deliveryInstructions}
                onChange={handleInputChange}
              />
            </label>
            <fieldset className="payment-options">
              <legend>Payment option</legend>
              {["Cash on Delivery", "Demo card (not processed)"].map(
                (method) => (
                  <label key={method}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={formValues.paymentMethod === method}
                      onChange={handleInputChange}
                    />
                    {method}
                  </label>
                ),
              )}
              {fieldErrors.paymentMethod && (
                <small className="field-error" role="alert">
                  {fieldErrors.paymentMethod}
                </small>
              )}
            </fieldset>
            {submissionError && (
              <p className="field-error" role="alert">
                {submissionError}
              </p>
            )}
          </section>
          <section className="checkout-items">
            {pricedCartItems.map((item) => (
              <div key={item.id}>
                <span>
                  <strong>
                    {item.quantity} × {item.name}
                  </strong>
                  <small>
                    ₹{item.price.toLocaleString("en-IN")} each
                  </small>
                </span>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </section>
        </div>
        <aside className="order-summary">
          <h2>Payment summary</h2>
          <dl>
            <div><dt>Subtotal</dt><dd>₹{subtotal.toLocaleString("en-IN")}</dd></div>
            <div><dt>10% off orders ₹500+</dt><dd>−₹{totals.discount.toLocaleString("en-IN")}</dd></div>
            <div><dt>Delivery</dt><dd>{totals.deliveryFee === 0 ? "Free" : `₹${totals.deliveryFee}`}</dd></div>
            <div className="grand-total"><dt>Total due</dt><dd>₹{totals.total.toLocaleString("en-IN")}</dd></div>
          </dl>
          <button
            className="checkout-button"
            type="submit"
            disabled={submissionStarted}
          >
            Place order
          </button>
          <Link className="back-link" to="/cart">Edit cart</Link>
        </aside>
      </form>
    </main>
  );
}

export default FoodCheckout;
