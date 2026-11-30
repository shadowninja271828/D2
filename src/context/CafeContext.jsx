import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getDefaultDishImage,
  restaurantConfig as defaultConfig,
} from '../data/restaurantConfig'
import { sanitizeWhatsappNumber } from '../utils/links'
import { decodeTableCode, encodeTableCode } from '../utils/tableCode'
import { CafeContext } from './useCafe'

const TABLE_SESSION_KEY = 'zarvera_table_session'
const PROMO_ITEM_ID = 'promo-special-offer'

function loadSavedOverrides() {
  try {
    const raw = window.localStorage.getItem(defaultConfig.admin.storageKey)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

function getInitialTable() {
  if (typeof window === 'undefined') return ''
  try {
    const params = new URLSearchParams(window.location.search)

    // 1. Check hidden table code param (?tc=ZRV-...)
    const tcParam = params.get('tc')
    if (tcParam) {
      const decoded = decodeTableCode(tcParam)
      if (decoded) {
        window.sessionStorage.setItem(TABLE_SESSION_KEY, decoded)
        return decoded
      }
    }

    // 2. Backward-compatible fallback for plain ?table=4 links
    const fromUrl = params.get('table')
    if (fromUrl && fromUrl.trim()) {
      const clean = fromUrl.trim().slice(0, 12)
      window.sessionStorage.setItem(TABLE_SESSION_KEY, clean)
      return clean
    }

    // 3. Persist across route switches during the session
    const fromSession = window.sessionStorage.getItem(TABLE_SESSION_KEY)
    return fromSession ? fromSession.trim().slice(0, 12) : ''
  } catch {
    return ''
  }
}

function mergeConfig(base, overrides) {
  if (!overrides) return base

  const mergedBusiness = {
    ...base.business,
    ...(overrides.business || {}),
  }

  const mergedOffer = {
    ...base.specialOffer,
    ...(overrides.specialOffer || {}),
  }

  const menuItems = Array.isArray(overrides.menuItems)
    ? overrides.menuItems
    : base.menuItems

  return {
    ...base,
    business: mergedBusiness,
    specialOffer: mergedOffer,
    menuItems,
  }
}

export function CafeProvider({ children }) {
  const [overrides, setOverrides] = useState(() => loadSavedOverrides())
  const [tableNumber, setTableNumberState] = useState(getInitialTable)
  const [tableModalOpen, setTableModalOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [cart, setCart] = useState({})

  const showToast = useCallback((message) => {
    setToastMessage(message)
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? '' : prev))
    }, 3000)
  }, [])

  useEffect(() => {
    try {
      if (!overrides) {
        window.localStorage.removeItem(defaultConfig.admin.storageKey)
      } else {
        window.localStorage.setItem(
          defaultConfig.admin.storageKey,
          JSON.stringify(overrides)
        )
      }
    } catch {
      // Ignore storage errors inside restricted in-app browsers
    }
  }, [overrides])

  const config = useMemo(() => mergeConfig(defaultConfig, overrides), [overrides])

  const setTableNumber = (nextTable) => {
    const clean = String(nextTable || '').trim().slice(0, 12)
    setTableNumberState(clean)
    try {
      if (clean) {
        window.sessionStorage.setItem(TABLE_SESSION_KEY, clean)
      } else {
        window.sessionStorage.removeItem(TABLE_SESSION_KEY)
      }
      const url = new URL(window.location.href)
      url.searchParams.delete('table')
      if (clean) {
        const encoded = encodeTableCode(clean)
        if (encoded) url.searchParams.set('tc', encoded)
      } else {
        url.searchParams.delete('tc')
      }
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore URL/storage errors in restricted WebViews
    }
  }

  const updateWhatsappNumber = (rawInput) => {
    const cleanWhatsapp = sanitizeWhatsappNumber(rawInput)
    const displayTenDigit =
      cleanWhatsapp.length === 12 && cleanWhatsapp.startsWith('91')
        ? cleanWhatsapp.slice(2)
        : cleanWhatsapp

    setOverrides((prev) => ({
      ...(prev || {}),
      business: {
        ...((prev && prev.business) || {}),
        whatsappNumber: cleanWhatsapp,
        phoneDisplay:
          displayTenDigit.length === 10
            ? `0${displayTenDigit.slice(0, 5)} ${displayTenDigit.slice(5)}`
            : displayTenDigit,
        phoneFormatted:
          displayTenDigit.length === 10
            ? `+91 ${displayTenDigit.slice(0, 5)} ${displayTenDigit.slice(5)}`
            : `+${cleanWhatsapp}`,
      },
    }))
  }

  const updateSpecialOffer = (patch) => {
    setOverrides((prev) => ({
      ...(prev || {}),
      specialOffer: {
        ...defaultConfig.specialOffer,
        ...((prev && prev.specialOffer) || {}),
        ...patch,
      },
    }))
  }

  const updateMenuItem = (itemId, patch) => {
    setOverrides((prev) => {
      const currentMenu =
        prev && Array.isArray(prev.menuItems)
          ? prev.menuItems
          : defaultConfig.menuItems
      return {
        ...(prev || {}),
        menuItems: currentMenu.map((item) =>
          item.id === itemId ? { ...item, ...patch } : item
        ),
      }
    })
  }

  const addMenuItem = ({
    name,
    category,
    price,
    description,
    isVeg,
    isTrending,
    image,
    tag,
  }) => {
    const cleanName = String(name || '').trim()
    if (!cleanName) return null
    const chosenCategory = category || defaultConfig.menuCategories[0]

    const newItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category: chosenCategory,
      name: cleanName,
      description:
        String(description || '').trim() ||
        'Freshly prepared to order at Zarvera Restaurant.',
      price: Math.max(1, Number(price) || 99),
      isVeg: Boolean(isVeg),
      isTrending: Boolean(isTrending),
      tag: String(tag || '').trim() || undefined,
      image: String(image || '').trim() || getDefaultDishImage(chosenCategory),
    }

    setOverrides((prev) => {
      const currentMenu =
        prev && Array.isArray(prev.menuItems)
          ? prev.menuItems
          : defaultConfig.menuItems
      return {
        ...(prev || {}),
        menuItems: [newItem, ...currentMenu],
      }
    })
    return newItem
  }

  const removeMenuItem = (itemId) => {
    setOverrides((prev) => {
      const currentMenu =
        prev && Array.isArray(prev.menuItems)
          ? prev.menuItems
          : defaultConfig.menuItems
      return {
        ...(prev || {}),
        menuItems: currentMenu.filter((item) => item.id !== itemId),
      }
    })
    setCart((prev) => {
      if (!prev[itemId]) return prev
      const next = { ...prev }
      delete next[itemId]
      return next
    })
  }

  const resetMenuToDefaults = () => {
    setOverrides((prev) => {
      if (!prev) return null
      const next = { ...prev }
      delete next.menuItems
      return Object.keys(next).length > 0 ? next : null
    })
  }

  const resetToDefaults = () => {
    setOverrides(null)
  }

  const incrementItem = (itemId) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }))
  }

  const decrementItem = (itemId) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] || 0) - 1
      if (nextQty <= 0) {
        const next = { ...prev }
        delete next[itemId]
        return next
      }
      return { ...prev, [itemId]: nextQty }
    })
  }

  const clearCart = () => {
    setCart({})
  }

  const addPromoToCart = useCallback(() => {
    const label =
      String(config.specialOffer.itemName || '').trim() ||
      config.specialOffer.badge ||
      'Special Offer'
    setCart((prev) => ({
      ...prev,
      [PROMO_ITEM_ID]: (prev[PROMO_ITEM_ID] || 0) + 1,
    }))
    showToast(`✓ Added "${label}" to cart`)
  }, [config.specialOffer.badge, config.specialOffer.itemName, showToast])

  const { cartItems, totalCount, totalPrice } = useMemo(() => {
    const items = []
    let count = 0
    let price = 0

    const promoQty = cart[PROMO_ITEM_ID] || 0
    if (promoQty > 0) {
      const promoPrice = Math.max(0, Number(config.specialOffer.price) || 0)
      const promoName =
        String(config.specialOffer.itemName || '').trim() ||
        `${config.specialOffer.badge || 'Special Offer'} — ${config.specialOffer.text}`
      items.push({
        item: {
          id: PROMO_ITEM_ID,
          name: promoName,
          price: promoPrice,
        },
        quantity: promoQty,
      })
      count += promoQty
      price += promoPrice * promoQty
    }

    for (const item of config.menuItems) {
      const qty = cart[item.id] || 0
      if (qty > 0) {
        items.push({ item, quantity: qty })
        count += qty
        price += item.price * qty
      }
    }
    return { cartItems: items, totalCount: count, totalPrice: price }
  }, [cart, config.menuItems, config.specialOffer])

  const value = useMemo(
    () => ({
      config,
      defaultConfig,
      hasCustomOverrides: Boolean(overrides),
      hasCustomMenu: Boolean(overrides && Array.isArray(overrides.menuItems)),
      tableNumber,
      setTableNumber,
      tableModalOpen,
      openTableModal: () => setTableModalOpen(true),
      closeTableModal: () => setTableModalOpen(false),
      toastMessage,
      showToast,
      cart,
      cartItems,
      totalCount,
      totalPrice,
      incrementItem,
      decrementItem,
      clearCart,
      addPromoToCart,
      promoCartQty: cart[PROMO_ITEM_ID] || 0,
      updateWhatsappNumber,
      updateSpecialOffer,
      updateMenuItem,
      addMenuItem,
      removeMenuItem,
      resetMenuToDefaults,
      resetToDefaults,
    }),
    [
      config,
      overrides,
      tableNumber,
      tableModalOpen,
      toastMessage,
      showToast,
      cart,
      cartItems,
      totalCount,
      totalPrice,
      addPromoToCart,
    ]
  )

  return <CafeContext.Provider value={value}>{children}</CafeContext.Provider>
}
