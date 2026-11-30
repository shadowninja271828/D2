import { useEffect, useMemo, useState } from 'react'
import { restaurantConfig as defaultConfig } from '../data/restaurantConfig'
import { sanitizeWhatsappNumber } from '../utils/links'
import { RestaurantContext } from './useRestaurant'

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

  const removedSet = new Set(Array.isArray(overrides.removedIds) ? overrides.removedIds : [])
  const menuEdits = overrides.menuEdits && typeof overrides.menuEdits === 'object' ? overrides.menuEdits : {}
  const addedItems = Array.isArray(overrides.addedItems) ? overrides.addedItems : []

  const combinedMenu = [...base.menuItems, ...addedItems]
    .filter((item) => !removedSet.has(item.id))
    .map((item) => (menuEdits[item.id] ? { ...item, ...menuEdits[item.id] } : item))

  return {
    ...base,
    business: mergedBusiness,
    specialOffer: mergedOffer,
    menuItems: combinedMenu,
  }
}

export function RestaurantProvider({ children }) {
  const [overrides, setOverrides] = useState(() => loadSavedOverrides())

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
        phoneDisplay: displayTenDigit,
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
      const existingEdits = (prev && prev.menuEdits) || {}
      return {
        ...(prev || {}),
        menuEdits: {
          ...existingEdits,
          [itemId]: {
            ...(existingEdits[itemId] || {}),
            ...patch,
          },
        },
      }
    })
  }

  const addMenuItem = ({ name, category, price, description, isVeg, tag }) => {
    const newItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category: category || defaultConfig.menuCategories[0],
      name: String(name || '').trim(),
      description:
        String(description || '').trim() || 'Freshly prepared to order at Slice N Sip.',
      price: Math.max(1, Number(price) || 99),
      isVeg: Boolean(isVeg),
      featured: true,
      tag: String(tag || '').trim() || undefined,
    }
    if (!newItem.name) return null

    setOverrides((prev) => ({
      ...(prev || {}),
      addedItems: [newItem, ...((prev && prev.addedItems) || [])],
    }))
    return newItem
  }

  const removeMenuItem = (itemId) => {
    setOverrides((prev) => {
      const prevAdded = (prev && prev.addedItems) || []
      const isCustom = prevAdded.some((item) => item.id === itemId)
      const prevRemoved = (prev && prev.removedIds) || []
      const nextEdits = { ...((prev && prev.menuEdits) || {}) }
      delete nextEdits[itemId]

      return {
        ...(prev || {}),
        addedItems: isCustom ? prevAdded.filter((item) => item.id !== itemId) : prevAdded,
        removedIds: isCustom
          ? prevRemoved
          : Array.from(new Set([...prevRemoved, itemId])),
        menuEdits: nextEdits,
      }
    })
  }

  const resetToDefaults = () => {
    setOverrides(null)
  }

  const value = useMemo(
    () => ({
      config,
      defaultConfig,
      hasCustomOverrides: Boolean(overrides),
      updateWhatsappNumber,
      updateSpecialOffer,
      updateMenuItem,
      addMenuItem,
      removeMenuItem,
      resetToDefaults,
    }),
    [config, overrides]
  )

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  )
}
