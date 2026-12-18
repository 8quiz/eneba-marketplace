import { Skeleton } from '../ui/Skeleton'

export function ProductSkeleton() {
  return (
    <div className="container-wide pt-[22px] pb-12" aria-busy="true">
      <Skeleton className="mb-[22px] h-5 w-72" />
      <div className="grid items-start gap-[30px] lg:grid-cols-[minmax(0,1fr)_350px]">
        <div className="flex flex-col gap-[30px] sm:flex-row">
          <Skeleton className="aspect-[2/3] w-[224px] shrink-0" />
          <div className="flex flex-1 flex-col gap-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-16 w-4/5" />
            <Skeleton className="mt-6 h-[140px] w-full" />
          </div>
        </div>
        <Skeleton className="h-[460px]" />
      </div>
      <Skeleton className="mt-8 h-[80px] lg:mr-[380px]" />
    </div>
  )
}
