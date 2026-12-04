
export default function SkeletonCard() {
  return (
   <div className="animate-pulse overflow-hidden rounded-lg bg-slate-700">
           {/* Poster placeholder */}
      <div className="aspect-[2/3] bg-slate-600"></div>

      {/* Movie details placeholders */}
      <div className="flex flex-col gap-2 p-3">
        <div className="title h-4 w-3/4 rounded bg-slate-500 sm:h-5"></div>
        <div className="rating h-4 w-1/2 rounded bg-slate-500 sm:h-5"></div>
        <div className="date h-4 w-2/3 rounded bg-slate-500 sm:h-5"></div>
        <div className="wishlist-button h-10 w-full rounded bg-slate-500"></div>
      </div>
    </div>
  )
}
