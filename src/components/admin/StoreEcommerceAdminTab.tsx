"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Lock,
  MessageCircle,
  PackageCheck,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import type {
  EcommerceOrder,
  EcommerceOrderStatus,
  EcommercePaymentConfig,
  TenantStore,
} from "@/types/tenant";

const DEFAULT_CFG: EcommercePaymentConfig = {
  allowWhatsappOrder: true,
  allowCustomGateway: false,
  allowPayOnPickup: true,
  gatewayProvider: "Razorpay / Custom Link",
  gatewayUrl: "",
  gatewayKeyId: "",
  upiId: "",
  deliveryFee: 0,
  freeDeliveryAbove: 499,
  orderInstructions: "",
};

export function StoreEcommerceAdminTab({
  store,
  setStore,
  orders,
  setOrders,
  orderEngine,
  basePath,
  flash,
  setError,
}: {
  store: TenantStore;
  setStore: React.Dispatch<React.SetStateAction<TenantStore>>;
  orders: EcommerceOrder[];
  setOrders: React.Dispatch<React.SetStateAction<EcommerceOrder[]>>;
  orderEngine: string;
  basePath: string;
  flash: (msg: string) => void;
  setError: (msg: string) => void;
}) {
  const isEnabled = Boolean(store.billing?.ecommerceEnabled);
  const initialCfg = {
    ...DEFAULT_CFG,
    ...(store.ecommerce?.paymentConfig || {}),
  };

  const [busy, setBusy] = useState(false);

  // Payment Gateway Config state
  const [allowWhatsappOrder, setAllowWhatsappOrder] = useState(initialCfg.allowWhatsappOrder);
  const [allowCustomGateway, setAllowCustomGateway] = useState(initialCfg.allowCustomGateway);
  const [allowPayOnPickup, setAllowPayOnPickup] = useState(initialCfg.allowPayOnPickup);
  const [gatewayProvider, setGatewayProvider] = useState(initialCfg.gatewayProvider);
  const [gatewayUrl, setGatewayUrl] = useState(initialCfg.gatewayUrl);
  const [gatewayKeyId, setGatewayKeyId] = useState(initialCfg.gatewayKeyId || "");
  const [upiId, setUpiId] = useState(initialCfg.upiId || "");
  const [whatsappNumber, setWhatsappNumber] = useState(store.whatsappNumber || "");
  const [deliveryFee, setDeliveryFee] = useState(String(initialCfg.deliveryFee ?? 0));
  const [freeDeliveryAbove, setFreeDeliveryAbove] = useState(
    String(initialCfg.freeDeliveryAbove ?? 499)
  );
  const [orderInstructions, setOrderInstructions] = useState(initialCfg.orderInstructions || "");

  // Product Form state
  const [prodName, setProdName] = useState("");
  const [prodBrand, setProdBrand] = useState("");
  const [prodCategory, setProdCategory] = useState("OTC & Wellness");
  const [prodPack, setProdPack] = useState("1 Pack");
  const [prodPrice, setProdPrice] = useState("");
  const [prodMrp, setProdMrp] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodImageUrl, setProdImageUrl] = useState("");
  const [prodRx, setProdRx] = useState(false);

  const products = store.ecommerce?.products || [];
  const shopHref = basePath ? `${basePath}/shop` : "/shop";

  if (!isEnabled) {
    const waSupport = `https://wa.me/918004877065?text=${encodeURIComponent(
      `Hello upmeds.in team, please activate the Optional E-Commerce & Online Order Add-on for ${store.storeName} (${store.subdomain}.upmeds.in).`
    )}`;
    return (
      <div className="bg-white rounded-2xl border border-amber-200 p-8 shadow-sm text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900">
          Optional E-Commerce &amp; Online Ordering Module Locked
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          This pharmacy&apos;s plan currently does not have the <strong>Online Order / E-Commerce Add-on</strong>{" "}
          activated. Once enabled by <strong>upmeds.in Super Admin</strong>, you can list products, connect
          your own pharmacy payment gateway (UPI / Razorpay / Cashfree / Payment Link) or WhatsApp checkout,
          and receive online customer orders directly on your subdomain.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href={waSupport}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request E-Commerce Activation on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  async function savePaymentConfig(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          whatsappNumber,
          ecommercePaymentConfig: {
            allowWhatsappOrder,
            allowCustomGateway,
            allowPayOnPickup,
            gatewayProvider,
            gatewayUrl,
            gatewayKeyId,
            upiId,
            deliveryFee: Number(deliveryFee) || 0,
            freeDeliveryAbove: Number(freeDeliveryAbove) || 0,
            orderInstructions,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save payment gateway settings.");
        return;
      }
      setStore(data.store);
      flash("Online payment gateway & WhatsApp order settings updated!");
    } finally {
      setBusy(false);
    }
  }

  async function addProduct(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: prodName,
          brandName: prodBrand || prodName,
          category: prodCategory,
          packSize: prodPack,
          price: Number(prodPrice),
          mrp: Number(prodMrp) || Number(prodPrice),
          description: prodDesc,
          imageUrl: prodImageUrl,
          rxRequired: prodRx,
          inStock: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not add product.");
        return;
      }
      setStore(data.store);
      setProdName("");
      setProdBrand("");
      setProdPrice("");
      setProdMrp("");
      setProdDesc("");
      setProdImageUrl("");
      setProdRx(false);
      flash("Product added to customer online shop!");
    } finally {
      setBusy(false);
    }
  }

  async function toggleProductStock(id: string, currentInStock: boolean) {
    const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/products`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, inStock: !currentInStock }),
    });
    const data = await res.json();
    if (res.ok && data.store) {
      setStore(data.store);
      flash("Product stock status updated.");
    } else {
      setError(data.error || "Failed to update product stock.");
    }
  }

  async function deleteProduct(id: string) {
    const res = await fetch(
      `/api/tenants/${encodeURIComponent(store.subdomain)}/products?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok && data.store) {
      setStore(data.store);
      flash("Product removed from online shop.");
    } else {
      setError(data.error || "Failed to delete product.");
    }
  }

  async function updateOrderStatus(
    orderId: string,
    status: EcommerceOrderStatus,
    actorNote?: string
  ) {
    const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/orders`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status, actorNote }),
    });
    const data = await res.json();
    if (res.ok && Array.isArray(data.orders)) {
      setOrders(data.orders);
      flash(
        status === "ROLLED_BACK"
          ? "Order atomically rolled back (ACID transaction + audit logged)."
          : `Order updated to ${status}.`
      );
    } else {
      setError(data.error || "Failed to update order status.");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-emerald-950">
                E-Commerce &amp; Online Order Portal Active
              </h2>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                Super Admin Approved
              </span>
            </div>
            <p className="text-xs text-emerald-800 mt-0.5">
              {products.length} products listed &bull; {orders.length} customer orders received.
            </p>
          </div>
        </div>
        <Link
          href={shopHref}
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl shadow-sm"
        >
          <span>Open Live Customer Shop</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 1. Payment Gateway & Checkout Configuration */}
      <form
        onSubmit={savePaymentConfig}
        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-brand-700" />
            <span>Pharmacy Checkout &amp; Custom Payment Gateway Settings</span>
          </h3>
          <span className="text-[11px] text-slate-500">
            Supports WhatsApp Order + Your Pharmacy&apos;s Own Payment Gateway / UPI
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-xs">
          <label className="flex items-center gap-2 font-bold text-slate-800 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={allowWhatsappOrder}
              onChange={(e) => setAllowWhatsappOrder(e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
            <span>Enable Order via WhatsApp</span>
          </label>
          <label className="flex items-center gap-2 font-bold text-slate-800 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={allowCustomGateway}
              onChange={(e) => setAllowCustomGateway(e.target.checked)}
              className="w-4 h-4 accent-brand-700"
            />
            <span>Enable Pharmacy Custom Payment Gateway / UPI</span>
          </label>
          <label className="flex items-center gap-2 font-bold text-slate-800 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={allowPayOnPickup}
              onChange={(e) => setAllowPayOnPickup(e.target.checked)}
              className="w-4 h-4 accent-brand-700"
            />
            <span>Enable Pay on Counter Pickup / COD</span>
          </label>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Order WhatsApp Number (91...)</label>
            <input
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="919839011223"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Gateway Provider Name
            </label>
            <input
              type="text"
              value={gatewayProvider}
              onChange={(e) => setGatewayProvider(e.target.value)}
              placeholder="Razorpay / Cashfree / PayU / UPI"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Pharmacy Payment / Checkout URL (Optional)
            </label>
            <input
              type="url"
              value={gatewayUrl}
              onChange={(e) => setGatewayUrl(e.target.value)}
              placeholder="https://razorpay.me/@yourpharmacy"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Pharmacy UPI ID (Auto UPI Pay Link)
            </label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="yourstore@okaxis"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Gateway Public Key ID (Optional, Never Secret Key)
            </label>
            <input
              type="text"
              value={gatewayKeyId}
              onChange={(e) => setGatewayKeyId(e.target.value)}
              placeholder="rzp_live_..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Delivery Fee (₹)</label>
              <input
                type="number"
                min={0}
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Free Above (₹)</label>
              <input
                type="number"
                min={0}
                value={freeDeliveryAbove}
                onChange={(e) => setFreeDeliveryAbove(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block font-bold text-slate-700 mb-1">
              Customer Order / Prescription Note
            </label>
            <input
              type="text"
              value={orderInstructions}
              onChange={(e) => setOrderInstructions(e.target.value)}
              placeholder="e.g., Same-day delivery within 5 km. Schedule H medicines require valid Rx."
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm cursor-pointer disabled:opacity-60"
        >
          Save Checkout &amp; Gateway Settings
        </button>
      </form>

      {/* 2. Add New Shop Product */}
      <form
        onSubmit={addProduct}
        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
      >
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Plus className="w-4 h-4 text-brand-700" />
          <span>List Product for Online Ordering</span>
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <input
            type="text"
            required
            value={prodName}
            onChange={(e) => setProdName(e.target.value)}
            placeholder="Product Name * (e.g. Dolo 650 Strip)"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="text"
            value={prodBrand}
            onChange={(e) => setProdBrand(e.target.value)}
            placeholder="Brand / Manufacturer"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="text"
            value={prodCategory}
            onChange={(e) => setProdCategory(e.target.value)}
            placeholder="Category (OTC, Diabetes, Baby Care)"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="text"
            value={prodPack}
            onChange={(e) => setProdPack(e.target.value)}
            placeholder="Pack Size (e.g. 15 Tablets)"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="number"
            required
            min={1}
            step="0.01"
            value={prodPrice}
            onChange={(e) => setProdPrice(e.target.value)}
            placeholder="Selling Price ₹ *"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="number"
            min={1}
            step="0.01"
            value={prodMrp}
            onChange={(e) => setProdMrp(e.target.value)}
            placeholder="MRP ₹ (optional)"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="url"
            value={prodImageUrl}
            onChange={(e) => setProdImageUrl(e.target.value)}
            placeholder="Product Image URL (optional)"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <label className="flex items-center gap-2 font-bold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={prodRx}
              onChange={(e) => setProdRx(e.target.checked)}
              className="w-4 h-4 accent-amber-600"
            />
            <span>Rx Required Badge</span>
          </label>
          <input
            type="text"
            value={prodDesc}
            onChange={(e) => setProdDesc(e.target.value)}
            placeholder="Short product description / composition"
            className="sm:col-span-2 lg:col-span-3 px-3 py-2 rounded-xl border border-slate-300"
          />
          <button
            type="submit"
            disabled={busy}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl cursor-pointer disabled:opacity-60"
          >
            + Add to Shop
          </button>
        </div>
      </form>

      {/* 3. Product Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900">
            Online Shop Catalog ({products.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Product &amp; Pack</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price / MRP</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                    No online products listed yet. Use the form above to add items.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{p.name}</span>
                        {p.rxRequired && (
                          <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
                            Rx
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {p.brandName} &bull; {p.packSize}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{p.category}</td>
                    <td className="px-4 py-3 font-mono font-bold text-slate-900">
                      ₹{p.price}
                      {p.mrp > p.price && (
                        <span className="ml-1.5 line-through text-slate-400 font-normal">
                          ₹{p.mrp}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleProductStock(p.id, p.inStock)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                          p.inStock
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-rose-50 text-rose-700 border border-rose-200"
                        }`}
                      >
                        {p.inStock ? "In Stock" : "Out of Stock"}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="text-rose-600 hover:text-rose-800 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Customer Online Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <PackageCheck className="w-4 h-4 text-brand-700" />
            <span>Customer Online Orders ({orders.length})</span>
          </h3>
          <span className="text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-full">
            ACID Engine: {orderEngine}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Order &amp; Date</th>
                <th className="px-4 py-3">Customer &amp; Address</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Payment &amp; Total</th>
                <th className="px-4 py-3">Status &amp; ACID Rollback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                    No customer online orders yet. Share your /shop link to start receiving orders!
                  </td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-slate-900">{ord.orderNumber}</div>
                      <div className="text-[11px] text-slate-500">
                        {ord.createdAt.slice(0, 16).replace("T", " ")}
                      </div>
                      {ord.events && ord.events.length > 0 && (
                        <div className="text-[10px] text-slate-500 mt-1 font-mono">
                          Trail:{" "}
                          {ord.events.map((ev) => ev.toStatus).join(" → ")}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900">{ord.customerName}</div>
                      <div className="font-mono text-slate-600">{ord.customerPhone}</div>
                      <div className="text-[11px] text-slate-500">
                        [{ord.fulfillmentType}] {ord.deliveryAddress}
                      </div>
                      {ord.notes && (
                        <div className="text-[11px] text-amber-800 mt-0.5">Note: {ord.notes}</div>
                      )}
                      {ord.prescriptionUrl && (
                        <a
                          href={ord.prescriptionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-brand-700 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded-full hover:underline"
                        >
                          View Prescription (Rx)
                        </a>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-700 space-y-0.5">
                      {ord.items.map((it) => (
                        <div key={it.productId}>
                          {it.name} &times; {it.qty} = ₹{it.lineTotal}
                        </div>
                      ))}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-extrabold text-emerald-700">₹{ord.totalAmount}</div>
                      <div className="text-[11px] text-slate-500">{ord.paymentMethod}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <select
                          value={ord.status}
                          onChange={(e) =>
                            updateOrderStatus(ord.id, e.target.value as EcommerceOrderStatus)
                          }
                          className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold text-xs"
                        >
                          <option value="NEW">NEW</option>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="DISPATCHED">DISPATCHED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                          <option value="ROLLED_BACK">ROLLED_BACK</option>
                        </select>
                        {ord.status !== "ROLLED_BACK" && ord.status !== "DELIVERED" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateOrderStatus(
                                ord.id,
                                "ROLLED_BACK",
                                "Manual ACID rollback triggered by Store Admin"
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] cursor-pointer"
                          >
                            Rollback
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
