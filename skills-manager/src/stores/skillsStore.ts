import { create } from 'zustand'
import type { Skill, FilterState } from '@/types'

interface SkillsState {
  skills: Skill[]
  selectedSkill: Skill | null
  filters: FilterState
  isLoading: boolean
  error: string | null
  
  // Actions
  setSkills: (skills: Skill[]) => void
  setSelectedSkill: (skill: Skill | null) => void
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  resetFilters: () => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

const initialFilters: FilterState = {
  category: null,
  tags: [],
  search: '',
  sort: 'installs',
  order: 'desc',
}

export const useSkillsStore = create<SkillsState>((set) => ({
  skills: [],
  selectedSkill: null,
  filters: initialFilters,
  isLoading: false,
  error: null,
  
  setSkills: (skills) => set({ skills }),
  setSelectedSkill: (skill) => set({ selectedSkill: skill }),
  
  setFilter: (key, value) => 
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
  
  resetFilters: () => set({ filters: initialFilters }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}))

export function useFilteredSkills(skills: Skill[], filters: FilterState): Skill[] {
  let filtered = [...skills]
  
  // Filter by category
  if (filters.category) {
    filtered = filtered.filter(s => s.category === filters.category)
  }
  
  // Filter by tags
  if (filters.tags.length > 0) {
    filtered = filtered.filter(s => 
      filters.tags.some(tag => s.tags.includes(tag))
    )
  }
  
  // Filter by search
  if (filters.search) {
    const search = filters.search.toLowerCase()
    filtered = filtered.filter(s => 
      s.name.toLowerCase().includes(search) ||
      s.description.toLowerCase().includes(search) ||
      s.tags.some(tag => tag.toLowerCase().includes(search))
    )
  }
  
  // Sort
  filtered.sort((a, b) => {
    const sortKey = filters.sort
    const order = filters.order === 'asc' ? 1 : -1
    
    if (sortKey === 'name') {
      return a.name.localeCompare(b.name) * order
    }
    
    const aVal = a[sortKey as keyof Skill]
    const bVal = b[sortKey as keyof Skill]
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return (aVal - bVal) * order
    }
    
    return 0
  })
  
  return filtered
}
