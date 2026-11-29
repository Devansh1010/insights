import UserSavedArticles from '@/domains/user/components/articles/UserSavedArticles'
import { Suspense } from 'react'

export default function SavedArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto py-20">
      <Suspense fallback={<div>Loading saved articles...</div>}>
        <UserSavedArticles />
      </Suspense>
    </div>
  )
}
