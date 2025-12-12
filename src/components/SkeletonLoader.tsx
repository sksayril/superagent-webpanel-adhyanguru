// Base skeleton component with shimmer effect
export function Skeleton({ className = '', rounded = 'rounded' }: { className?: string; rounded?: string }) {
  return (
    <div
      className={`bg-gray-200 animate-pulse ${rounded} ${className}`}
      style={{
        background: 'linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }}
    />
  );
}

// Skeleton for stat cards
export function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-gray-200 to-gray-300"></div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="w-12 h-12" rounded="rounded-lg" />
          <Skeleton className="w-5 h-5" rounded="rounded" />
        </div>
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-8 w-32" />
      </div>
    </div>
  );
}

// Skeleton for agent list items
export function AgentCardSkeleton() {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <Skeleton className="w-12 h-12" rounded="rounded-full" />
            <div>
              <Skeleton className="h-5 w-32 mb-2" />
              <Skeleton className="h-4 w-20" rounded="rounded" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton for commission list items
export function CommissionCardSkeleton() {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Skeleton className="w-10 h-10" rounded="rounded-full" />
            <div>
              <Skeleton className="h-5 w-32 mb-1" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 ml-13">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-5 w-32" rounded="rounded" />
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-6 w-20" rounded="rounded-full" />
        </div>
      </div>
    </div>
  );
}

// Skeleton for dashboard page
export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div>
        <Skeleton className="h-9 w-48 mb-2" />
        <Skeleton className="h-5 w-64" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="w-6 h-6" rounded="rounded" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-gray-100">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-32" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl shadow-sm p-6">
          <Skeleton className="h-6 w-40 mb-4 bg-white/20" />
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <Skeleton className="h-4 w-20 bg-white/20" />
                <Skeleton className="h-6 w-16 bg-white/20" />
              </div>
              <Skeleton className="h-3 w-full bg-white/20" rounded="rounded-full" />
            </div>
            <div className="pt-4">
              <Skeleton className="h-4 w-48 mb-2 bg-white/20" />
              <Skeleton className="h-8 w-40 bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton for agents page
export function AgentsSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-40 mb-2" />
        <Skeleton className="h-5 w-56" />
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Skeleton className="h-10 flex-1" rounded="rounded-lg" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-20" rounded="rounded-lg" />
            <Skeleton className="h-10 w-24" rounded="rounded-lg" />
            <Skeleton className="h-10 w-28" rounded="rounded-lg" />
          </div>
        </div>

        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <AgentCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Skeleton for commissions page
export function CommissionsSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-48 mb-2" />
        <Skeleton className="h-5 w-64" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-sm p-6">
          <Skeleton className="w-8 h-8 mb-2 bg-white/20" rounded="rounded" />
          <Skeleton className="h-4 w-32 mb-1 bg-white/20" />
          <Skeleton className="h-8 w-24 bg-white/20" />
        </div>
        {[1, 2].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-6">
            <Skeleton className="w-6 h-6 mb-2" rounded="rounded" />
            <Skeleton className="h-4 w-20 mb-1" />
            <Skeleton className="h-8 w-16" />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-10 w-20" rounded="rounded-lg" />
          ))}
        </div>

        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <CommissionCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Skeleton for targets page
export function TargetsSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-40 mb-2" />
        <Skeleton className="h-5 w-56" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="w-12 h-12 bg-white/20" rounded="rounded-full" />
            <div>
              <Skeleton className="h-6 w-40 mb-2 bg-white/20" />
              <Skeleton className="h-4 w-32 bg-white/20" />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <Skeleton className="h-4 w-28 bg-white/20" />
                <Skeleton className="h-6 w-16 bg-white/20" />
              </div>
              <Skeleton className="h-4 w-full bg-white/20" rounded="rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Skeleton className="h-4 w-20 mb-1 bg-white/20" />
                  <Skeleton className="h-8 w-32 bg-white/20" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="w-12 h-12" rounded="rounded-full" />
            <div>
              <Skeleton className="h-6 w-40 mb-2" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-gray-100">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-5 w-32" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Skeleton className="w-6 h-6" rounded="rounded" />
          <Skeleton className="h-6 w-48" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="text-center p-6 bg-gray-50 rounded-lg">
              <Skeleton className="h-4 w-32 mx-auto mb-2" />
              <Skeleton className="h-8 w-40 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Skeleton for wallet page
export function WalletSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-32 mb-2" />
        <Skeleton className="h-5 w-48" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-sky-500 via-sky-600 to-sky-700 rounded-xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Skeleton className="w-12 h-12 bg-white/20" rounded="rounded-full" />
                <div>
                  <Skeleton className="h-4 w-28 mb-2 bg-white/20" />
                  <Skeleton className="h-10 w-40 bg-white/20" />
                </div>
              </div>
              <Skeleton className="h-4 w-16 bg-white/20" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Skeleton className="h-4 w-20 mb-2 bg-white/20" />
                  <Skeleton className="h-8 w-32 bg-white/20" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <Skeleton className="w-10 h-10" rounded="rounded-full" />
                <div>
                  <Skeleton className="h-4 w-24 mb-1" />
                  <Skeleton className="h-6 w-32" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <Skeleton className="h-6 w-40 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="text-center p-4 bg-gray-50 rounded-lg">
              <Skeleton className="w-8 h-8 mx-auto mb-2" rounded="rounded" />
              <Skeleton className="h-4 w-28 mx-auto mb-1" />
              <Skeleton className="h-6 w-32 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Skeleton for agent code page
export function AgentCodeSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-40 mb-2" />
        <Skeleton className="h-5 w-72" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="w-12 h-12 bg-white/20" rounded="rounded-full" />
            <div>
              <Skeleton className="h-6 w-40 mb-2 bg-white/20" />
              <Skeleton className="h-4 w-32 bg-white/20" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
            <Skeleton className="h-4 w-24 mb-2 bg-white/20" />
            <Skeleton className="h-16 w-full bg-white/20" rounded="rounded" />
          </div>
          <div className="flex gap-3">
            <Skeleton className="h-12 flex-1 bg-white/20" rounded="rounded-lg" />
            <Skeleton className="h-12 w-12 bg-white/20" rounded="rounded-lg" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="w-12 h-12" rounded="rounded-full" />
            <div>
              <Skeleton className="h-6 w-40 mb-2" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <Skeleton className="h-20 w-full mb-4" rounded="rounded-lg" />
          <Skeleton className="h-12 w-full" rounded="rounded-lg" />
          <div className="mt-8 pt-6 border-t border-gray-200">
            <Skeleton className="h-5 w-32 mb-3" />
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-2">
                  <Skeleton className="w-5 h-5" rounded="rounded-full" />
                  <Skeleton className="h-4 w-48" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl shadow-sm p-6">
        <div className="flex items-start gap-4">
          <Skeleton className="w-12 h-12" rounded="rounded-full" />
          <div className="flex-1">
            <Skeleton className="h-5 w-40 mb-2" />
            <Skeleton className="h-4 w-full mb-4" />
            <div className="flex flex-wrap gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-4 w-24" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton for app initial loading
export function AppSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
        <Skeleton className="h-6 w-32 mx-auto bg-white/20" />
      </div>
    </div>
  );
}


