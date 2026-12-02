import "@testing-library/jest-dom/vitest"
import { vi } from "vitest"

vi.mock('@/context/Auth', () => ({
  useAuth: vi.fn(() => ({
    isAuthenticated: false,
    token: undefined,
    isLoading: false,
    refreshToken: vi.fn()
  })),
  AuthCtxProvider: ({ children }: any) => children
}))

// Mock ResizeObserver for ArcGIS
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

// Mock ArcGIS web-component registrations (they need a real browser)
vi.mock("@arcgis/map-components/components/arcgis-map", () => ({}))
vi.mock("@arcgis/map-components/components/arcgis-search", () => ({}))
vi.mock("@arcgis/map-components/components/arcgis-home", () => ({}))
vi.mock("@arcgis/map-components/components/arcgis-zoom", () => ({}))
vi.mock("@arcgis/map-components/components/arcgis-expand", () => ({}))
vi.mock("@arcgis/map-components/components/arcgis-basemap-gallery", () => ({}))
