"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import type {
  EcommerceOrder,
  EcommercePaymentMethod,
  PublicTenantStore,
} from "@/types/tenant";

interface OrderResultState {
  order: EcommerceOrder;
  whatsappUrl: string;
  paymentRedirectUrl: string;
}

export function TenantShopView({
  store,
  basePath,
  previewLimit,
}: {
  store: PublicTenantStore;
  basePath: string;
  previewLimit?: number;
}) {
  const isEnabled = Boolean(store.billing?.ecommerceEnabled && store.ecommerce);
  const products = store.ecommerce?.products || [];
  const paymentConfig = store.ecommerce?.paymentConfig;
  const { primaryColor, accentColor } = store.theme;

  const storageKey = `upmeds_cart_${store.subdomain}`;
  const [cart, setCart] = useState<Record<string, number>>({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");

  // Checkout fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [fulfillmentType, setFulfillmentType] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [prescriptionUrl, setPrescriptionUrl] = useState("");
  const [prescriptionName, setPrescriptionName] = useState("");
  const [uploadingRx, setUploadingRx] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<EcommercePaymentMethod>(() => {
    if (paymentConfig?.allowWhatsappOrder) return "WHATSAPP";
    if (paymentConfig?.allowCustomGateway) return "CUSTOM_GATEWAY";
    return "PAY_ON_PICKUP";
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderResult, setOrderResult] = useState<OrderResultState | null>(null);

  useEffect(() => {
    if (!isEnabled) return;
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, number>;
        if (parsed && typeof parsed === "object") {
          setCart(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [isEnabled, storageKey]);

  function updateQty(productId: string, delta: number) {
    setCart((prev) => {
      const nextQty = Math.max(0, Math.min(50, (prev[productId] || 0) + delta));
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[productId];
      } else {
        updated[productId] = nextQty;
      }
      try {
        window.sessionStorage.setItem(storageKey, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["ALL", ...Array.from(set)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== "ALL" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
    return previewLimit ? list.slice(0, previewLimit) : list;
  }, [products, category, search, previewLimit]);

  const cartLines = useMemo(() => {
    return products
      .filter((p) => p.inStock && (cart[p.id] || 0) > 0)
      .map((p) => ({
        product: p,
        qty: cart[p.id] || 0,
        lineTotal: Math.round(p.price * (cart[p.id] || 0) * 100) / 100,
      }));
  }, [products, cart]);

  const totalItems = cartLines.reduce((acc, item) => acc + item.qty, 0);
  const hasRxItems = cartLines.some((item) => Boolean(item.product.rxRequired));
  const subtotal = Math.round(cartLines.reduce((acc, item) => acc + item.lineTotal, 0) * 100) / 100;
  const freeThreshold = Number(paymentConfig?.freeDeliveryAbove || 0);
  const feeBase = Number(paymentConfig?.deliveryFee || 0);
  const deliveryFee =
    totalItems === 0 ||
    fulfillmentType === "PICKUP" ||
    (freeThreshold > 0 && subtotal >= freeThreshold)
      ? 0
      : feeBase;
  const totalAmount = Math.round((subtotal + deliveryFee) * 100) / 100;

  if (!isEnabled || !paymentConfig) {
    return null;
  }

  const shopHref = basePath ? `${basePath}/shop` : "/shop";

  async function handlePrescriptionPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingRx(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(
        `/api/tenants/${encodeURIComponent(store.subdomain)}/prescription-upload`,
        { method: "POST", body: fd }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not upload prescription.");
        return;
      }
      setPrescriptionUrl(data.url || "");
      setPrescriptionName(file.name);
    } catch {
      setError("Failed to upload prescription file.");
    } finally {
      setUploadingRx(false);
    }
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cartLines.length === 0) {
      setError("Please add at least one product to your cart.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          fulfillmentType,
          deliveryAddress: fulfillmentType === "PICKUP" ? "Counter Pickup" : deliveryAddress,
          paymentMethod,
          notes,
          prescriptionUrl,
          items: cartLines.map((c) => ({ productId: c.product.id, qty: c.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not place your order.");
        return;
      }

      setOrderResult({
        order: data.order,
        whatsappUrl: data.whatsappUrl || "",
        paymentRedirectUrl: data.paymentRedirectUrl || "",
      });
      setCart({});
      setPrescriptionUrl("");
      setPrescriptionName("");
      try {
        window.sessionStorage.removeItem(storageKey);
      } catch {
        // ignore
      }
    } finally {
      setSubmitting(false);
    }
  }

  // Homepage Preview Mode
  if (previewLimit) {
    return (
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" style={{ color: primaryColor }} />
              <span>Order Medicines &amp; Wellness Online</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select products and checkout via WhatsApp
              {paymentConfig.allowCustomGateway ? ` or ${paymentConfig.gatewayProvider}` : ""}.
            </p>
          </div>
          <Link
            href={shopHref}
            style={{ color: primaryColor }}
            className="inline-flex items-center gap-1 text-xs font-extrabold hover:underline"
          >
            <span>
              Open Full Online Shop ({products.length}){totalItems > 0 ? ` • Cart (${totalItems})` : ""}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map((p) => {
            const qty = cart[p.id] || 0;
            return (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase">
                    <span
                      style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                      className="px-2 py-0.5 rounded-full"
                    >
                      {p.category}
                    </span>
                    {p.rxRequired && (
                      <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                        Rx Required
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mt-2">{p.name}</h3>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {p.brandName} &bull; {p.packSize}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div>
                    <div className="font-extrabold text-slate-900 text-base">₹{p.price}</div>
                    {p.mrp > p.price && (
                      <div className="text-[11px] text-slate-400 line-through">MRP ₹{p.mrp}</div>
                    )}
                  </div>
                  {!p.inStock ? (
                    <span className="text-[11px] font-bold text-rose-600">Out of Stock</span>
                  ) : qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQty(p.id, 1)}
                      style={{ backgroundColor: primaryColor }}
                      className="inline-flex items-center gap-1 text-white text-xs font-bold px-3 py-2 rounded-xl cursor-pointer hover:opacity-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-slate-100 rounded-xl px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, -1)}
                        className="p-1 text-slate-700 hover:text-slate-900 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-extrabold text-slate-900 min-w-[16px] text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, 1)}
                        className="p-1 text-slate-700 hover:text-slate-900 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {totalItems > 0 && (
          <div className="rounded-2xl bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-bold flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-emerald-400" />
              <span>
                {totalItems} item{totalItems > 1 ? "s" : ""} selected &bull; Subtotal ₹{subtotal}
              </span>
            </div>
            <Link
              href={shopHref}
              style={{ backgroundColor: accentColor }}
              className="inline-flex items-center gap-1.5 text-white text-xs font-extrabold px-4 py-2 rounded-xl"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </section>
    );
  }

  // Full Shop + Cart + Checkout Page
  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Left: Catalog */}
      <div className="lg:col-span-7 space-y-5">
        {paymentConfig.orderInstructions && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-900 font-medium">
            {paymentConfig.orderInstructions}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medicines, wellness products, brand or category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none focus:border-slate-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              style={category === cat ? { backgroundColor: primaryColor, color: "#fff" } : undefined}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                category === cat
                  ? "border-transparent shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            No matching products found. Contact {store.storeName} directly on WhatsApp for assistance.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {filteredProducts.map((p) => {
              const qty = cart[p.id] || 0;
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase">
                      <span
                        style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                        className="px-2.5 py-0.5 rounded-full"
                      >
                        {p.category}
                      </span>
                      {p.rxRequired && (
                        <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                          Prescription (Rx)
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{p.name}</h3>
                    <div className="text-xs font-semibold text-slate-500">
                      {p.brandName} &bull; {p.packSize}
                    </div>
                    {p.description && (
                      <p className="text-xs text-slate-600 leading-relaxed">{p.description}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <div>
                      <span className="text-lg font-extrabold text-slate-900">₹{p.price}</span>
                      {p.mrp > p.price && (
                        <span className="ml-2 text-xs text-slate-400 line-through">₹{p.mrp}</span>
                      )}
                    </div>
                    {!p.inStock ? (
                      <span className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-xl">
                        Out of Stock
                      </span>
                    ) : qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, 1)}
                        style={{ backgroundColor: primaryColor }}
                        className="inline-flex items-center gap-1.5 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer hover:opacity-95 shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Order</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2.5 bg-slate-100 rounded-xl px-2.5 py-1.5 border border-slate-200">
                        <button
                          type="button"
                          onClick={() => updateQty(p.id, -1)}
                          className="p-1 text-slate-700 hover:text-slate-900 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-extrabold text-slate-900 min-w-[20px] text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(p.id, 1)}
                          className="p-1 text-slate-700 hover:text-slate-900 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Right: Cart & Checkout */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5 lg:sticky lg:top-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" style={{ color: primaryColor }} />
            <span>Your Order Cart ({totalItems})</span>
          </h2>
          {subtotal > 0 && freeThreshold > 0 && subtotal < freeThreshold && (
            <span className="text-[11px] font-semibold text-amber-700">
              Free delivery above ₹{freeThreshold}
            </span>
          )}
        </div>

        {orderResult ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Order Recorded: {orderResult.order.orderNumber}</span>
              </div>
              <p className="text-xs text-emerald-800">
                Total Payable: <strong>₹{orderResult.order.totalAmount}</strong> (
                {orderResult.order.paymentMethod})
              </p>
            </div>

            {orderResult.whatsappUrl && (
              <a
                href={orderResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order Details on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {orderResult.paymentRedirectUrl && (
              <a
                href={orderResult.paymentRedirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: primaryColor }}
                className="w-full inline-flex items-center justify-center gap-2 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow hover:opacity-95"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  Pay ₹{orderResult.order.totalAmount} via {paymentConfig.gatewayProvider}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {paymentConfig.allowCustomGateway && paymentConfig.upiId && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700">
                <strong>Pharmacy UPI ID:</strong>{" "}
                <span className="font-mono font-bold text-slate-900">{paymentConfig.upiId}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setOrderResult(null)}
              className="w-full text-xs font-bold text-slate-600 hover:text-slate-900 py-2 cursor-pointer"
            >
              Place Another Order
            </button>
          </div>
        ) : (
          <form onSubmit={placeOrder} className="space-y-4">
            {cartLines.length === 0 ? (
              <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                Select products from the list to build your pharmacy order.
              </div>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {cartLines.map(({ product, qty, lineTotal }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-2 text-xs bg-slate-50 rounded-xl px-3 py-2 border border-slate-200"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 truncate">{product.name}</div>
                      <div className="text-[11px] text-slate-500">
                        ₹{product.price} &times; {qty}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-extrabold text-slate-900">₹{lineTotal}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charges</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between font-extrabold text-slate-900 text-sm pt-1 border-t border-slate-200">
                <span>Total Payable</span>
                <span>₹{totalAmount}</span>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setFulfillmentType("DELIVERY")}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border font-bold cursor-pointer ${
                  fulfillmentType === "DELIVERY"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-300"
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Home Delivery</span>
              </button>
              <button
                type="button"
                onClick={() => setFulfillmentType("PICKUP")}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border font-bold cursor-pointer ${
                  fulfillmentType === "PICKUP"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-300"
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Counter Pickup</span>
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="10-Digit Mobile / WhatsApp Number *"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
              />
              {fulfillmentType === "DELIVERY" && (
                <textarea
                  rows={2}
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Full Delivery Address & Landmark *"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              )}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800">
                    Prescription Photo / PDF {hasRxItems ? "(Recommended for Rx)" : "(Optional)"}
                  </span>
                  {prescriptionUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setPrescriptionUrl("");
                        setPrescriptionName("");
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                {hasRxItems && !prescriptionUrl && (
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                    Cart includes Rx medicines. Upload your doctor&apos;s prescription photo for pharmacist verification.
                  </p>
                )}
                {prescriptionUrl ? (
                  <div className="flex items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-2 text-[11px] text-emerald-900">
                    <span className="font-semibold truncate">
                      Attached: {prescriptionName || "Prescription file"}
                    </span>
                    <a
                      href={prescriptionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline shrink-0"
                    >
                      Preview
                    </a>
                  </div>
                ) : (
                  <label className="block w-full text-center px-3 py-2 rounded-xl border border-dashed border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                    {uploadingRx ? "Uploading Prescription..." : "Upload Prescription (JPG, PNG, PDF)"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      onChange={handlePrescriptionPick}
                      disabled={uploadingRx}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional note / prescription remark"
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-700">Choose Order / Payment Mode:</div>
              {paymentConfig.allowWhatsappOrder && (
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "WHATSAPP"}
                    onChange={() => setPaymentMethod("WHATSAPP")}
                    className="accent-emerald-600"
                  />
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-bold text-slate-800">
                    Order via WhatsApp (Confirm &amp; Pay Pharmacy)
                  </span>
                </label>
              )}
              {paymentConfig.allowCustomGateway && (
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "CUSTOM_GATEWAY"}
                    onChange={() => setPaymentMethod("CUSTOM_GATEWAY")}
                    className="accent-brand-700"
                  />
                  <CreditCard className="w-4 h-4 text-brand-700 shrink-0" />
                  <span className="font-bold text-slate-800">
                    Pay Online ({paymentConfig.gatewayProvider})
                  </span>
                </label>
              )}
              {paymentConfig.allowPayOnPickup && (
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "PAY_ON_PICKUP"}
                    onChange={() => setPaymentMethod("PAY_ON_PICKUP")}
                    className="accent-slate-800"
                  />
                  <Store className="w-4 h-4 text-slate-700 shrink-0" />
                  <span className="font-bold text-slate-800">Pay at Counter / Cash on Delivery</span>
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || cartLines.length === 0}
              style={{ backgroundColor: primaryColor }}
              className="w-full text-white font-extrabold text-sm py-3 rounded-xl shadow cursor-pointer disabled:opacity-50 hover:opacity-95 transition"
            >
              {submitting
                ? "Submitting Order..."
                : paymentMethod === "WHATSAPP"
                  ? `Confirm & Send on WhatsApp (₹${totalAmount})`
                  : paymentMethod === "CUSTOM_GATEWAY"
                    ? `Place Order & Pay ₹${totalAmount}`
                    : `Confirm Order (₹${totalAmount})`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
