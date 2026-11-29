declare global {
  interface Window {
    gtag?: (...args: any[]) => void
    dataLayer?: any[]
  }
}

export function trackPageView(path: string, title?: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  const fullPath = path.startsWith("#") ? `/${path}` : `/#${path}`
  window.gtag("event", "page_view", {
    page_title: title || document.title,
    page_location: window.location.href,
    page_path: fullPath,
  })
}

export function trackProductView(product: {
  id: string
  code?: string
  name: string
  category: string
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  window.gtag("event", "view_item", {
    currency: "INR",
    value: 0,
    items: [
      {
        item_id: product.code || product.id,
        item_name: product.name,
        item_category: product.category,
      },
    ],
  })

  // Also log custom event for easy viewing in GA4 dashboard
  window.gtag("event", "product_view", {
    product_code: product.code || product.id,
    product_name: product.name,
    product_category: product.category,
  })
}

export function trackContactInquiry(
  type: "whatsapp" | "call" | "email",
  productName?: string,
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  window.gtag("event", "generate_lead", {
    contact_method: type,
    product: productName || "general",
  })
}
