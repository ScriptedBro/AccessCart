/**
 * Checkout Page — Multi-section form with validation and order summary.
 * Accessibility: Every input has an associated label, validation errors
 * are linked via aria-describedby and announced with role="alert",
 * form sections use fieldset/legend for screen reader grouping.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/FormInput";
import { useCart } from "@/context/CartContext";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialForm: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.firstName.trim()) errors.firstName = "First name is required";
  if (!data.lastName.trim()) errors.lastName = "Last name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address";
  if (!data.address.trim()) errors.address = "Address is required";
  if (!data.city.trim()) errors.city = "City is required";
  if (!data.state.trim()) errors.state = "State is required";
  if (!data.zip.trim()) errors.zip = "ZIP code is required";
  else if (!/^\d{5}(-\d{4})?$/.test(data.zip)) errors.zip = "Enter a valid ZIP code";
  if (!data.cardNumber.trim()) errors.cardNumber = "Card number is required";
  else if (data.cardNumber.replace(/\s/g, "").length < 16) errors.cardNumber = "Enter a valid card number";
  if (!data.expiry.trim()) errors.expiry = "Expiry date is required";
  else if (!/^\d{2}\/\d{2}$/.test(data.expiry)) errors.expiry = "Use MM/YY format";
  if (!data.cvv.trim()) errors.cvv = "CVV is required";
  else if (!/^\d{3,4}$/.test(data.cvv)) errors.cvv = "Enter a valid CVV";
  return errors;
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const shipping = totalPrice >= 100 ? 0 : 8.95;
  const orderTotal = totalPrice + shipping;

  const updateField = (field: keyof FormData) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Focus the first invalid field for accessibility
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setSubmitted(true);
    clearCart();
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground">No items to checkout</h1>
        <p className="text-muted-foreground mt-2">Add some items to your cart first.</p>
        <Button asChild variant="outline" className="mt-6 active:scale-[0.97]">
          <Link to="/products">Browse Products</Link>
        </Button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--success))]/10 mb-6">
          <Check size={32} className="text-[hsl(var(--success))]" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Order Confirmed!</h1>
        <p className="text-muted-foreground mt-3 max-w-md mx-auto">
          Thank you for your order. You'll receive a confirmation email shortly. (This is a demo — no actual order was placed.)
        </p>
        <Button asChild size="lg" className="mt-8 active:scale-[0.97]">
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ChevronLeft size={16} aria-hidden="true" />
        Back to cart
      </Link>

      <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping — fieldset/legend for screen reader grouping */}
            <fieldset className="rounded-lg border border-border bg-card p-6 space-y-4">
              <legend className="text-lg font-semibold text-foreground px-2">Shipping Information</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput id="firstName" label="First Name" value={form.firstName} onChange={updateField("firstName")} error={errors.firstName} required autoComplete="given-name" />
                <FormInput id="lastName" label="Last Name" value={form.lastName} onChange={updateField("lastName")} error={errors.lastName} required autoComplete="family-name" />
              </div>
              <FormInput id="email" label="Email" type="email" value={form.email} onChange={updateField("email")} error={errors.email} required autoComplete="email" />
              <FormInput id="address" label="Address" value={form.address} onChange={updateField("address")} error={errors.address} required autoComplete="street-address" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <FormInput id="city" label="City" value={form.city} onChange={updateField("city")} error={errors.city} required autoComplete="address-level2" />
                <FormInput id="state" label="State" value={form.state} onChange={updateField("state")} error={errors.state} required autoComplete="address-level1" />
                <FormInput id="zip" label="ZIP Code" value={form.zip} onChange={updateField("zip")} error={errors.zip} required autoComplete="postal-code" />
              </div>
            </fieldset>

            {/* Payment */}
            <fieldset className="rounded-lg border border-border bg-card p-6 space-y-4">
              <legend className="text-lg font-semibold text-foreground px-2">Payment Details</legend>
              <FormInput id="cardNumber" label="Card Number" value={form.cardNumber} onChange={updateField("cardNumber")} error={errors.cardNumber} required placeholder="1234 5678 9012 3456" autoComplete="cc-number" />
              <div className="grid grid-cols-2 gap-4">
                <FormInput id="expiry" label="Expiry Date" value={form.expiry} onChange={updateField("expiry")} error={errors.expiry} required placeholder="MM/YY" autoComplete="cc-exp" />
                <FormInput id="cvv" label="CVV" value={form.cvv} onChange={updateField("cvv")} error={errors.cvv} required placeholder="123" autoComplete="cc-csc" />
              </div>
            </fieldset>

            <Button type="submit" size="lg" className="w-full sm:w-auto active:scale-[0.97]">
              Place Order — ${orderTotal.toFixed(2)}
            </Button>
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-lg border border-border bg-card p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
              <ul className="space-y-3 mb-4">
                {items.map((item) => (
                  <li key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate mr-2">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-medium tabular-nums shrink-0">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="space-y-2 border-t border-border pt-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="font-medium tabular-nums">${totalPrice.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="font-medium tabular-nums">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd>
                </div>
                <div className="flex justify-between text-base font-bold border-t border-border pt-2">
                  <dt>Total</dt>
                  <dd className="tabular-nums">${orderTotal.toFixed(2)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
