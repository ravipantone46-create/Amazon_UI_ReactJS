import { FiStar } from 'react-icons/fi'

export default function Rating({ rating, reviews, compact = false }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex text-amazon-orange">
        {Array.from({ length: 5 }).map((_, index) => (
          <FiStar key={index} className={index < Math.round(rating) ? 'fill-current' : ''} />
        ))}
      </div>
      <span className={compact ? 'text-xs text-slate-500 dark:text-slate-400' : 'text-sm text-slate-600 dark:text-slate-300'}>
        {rating} ({reviews.toLocaleString()})
      </span>
    </div>
  )
}
