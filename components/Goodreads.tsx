'use client'

import { useState } from 'react'

import getReadableTimestamp from '@/utils/getReadableTimestamp'
import PublisherTag from '@/types/publisherTag'
import BookTable from './Table'
import Book from '@/types/book'
import SearchBar from './SearchBar'

const Goodreads = ({ data, publisherTags }: { data: { lastUpdatedOn: number, list: Book[] }, publisherTags: PublisherTag[] }) => {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchText, setSearchText] = useState('')

  const formattedSearchText = searchText.trim().toLowerCase()
  const filteredBooks = data.list
    .filter(({ publisher, title }) => (
      (!selectedTags.length || selectedTags.includes(publisher)) &&
      (!formattedSearchText || title.toLowerCase().includes(formattedSearchText))
    ))
    .sort((a, b) => b.rating - a.rating)

  const onToggleTag = (key: string) => {
    const newTags: string[] = [...selectedTags]
    const index = newTags.indexOf(key)

    if (index === -1) {
      setSelectedTags([...newTags, key])
      return
    }

    newTags.splice(index, 1)
    setSelectedTags(newTags)
  }

  return (
    <div>
      <FilterBar isAnySelected={!!selectedTags.length} tags={publisherTags} toggleTag={onToggleTag} />
      <SearchBar value={searchText} onChange={setSearchText} />
      <BookTable data={filteredBooks} />

      <p>This list was last updated on: {getReadableTimestamp(data.lastUpdatedOn)}</p>
    </div>
  )
}

const FilterBar = ({ isAnySelected, tags, toggleTag }: { isAnySelected: boolean, tags: { key: string, label: string }[], toggleTag: (key: string) => void }) => {
  return (
    <div>
      <h2>Filters {!isAnySelected && '(select any filter to narrow down results)'}</h2>
      {tags.map(({ key, label }) => (
        <button key={key} onClick={() => toggleTag(key)}>{label}</button>
      ))}
    </div>
  )
}

export default Goodreads