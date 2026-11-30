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

  let mergedMenu = base.menuItems
  if (overrides.menuEdits && typeof overrides.menuEdits === 'object') {
    mergedMenu = base.menuItems.map((item) =>
      overrides.menuEdits[item.id]
        ? { ...item, ...overrides.menuEdits[item.id] }
        : item
    )
  }

  return {
    ...base,
    business: mergedBusiness,
    specialOffer: mergedOffer,
    menuItems: mergedMenu,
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
