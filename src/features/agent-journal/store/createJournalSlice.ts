import { mockJournal } from "@/data/mockJournal"
import type { JournalEntry } from "@/types"

export const createJournalSlice = (set: any) => ({
  journal: mockJournal as JournalEntry[],
  prependJournalEntry: (entry: JournalEntry) =>
    set((state: { journal: JournalEntry[] }) => ({ journal: [entry, ...state.journal] }))
})
