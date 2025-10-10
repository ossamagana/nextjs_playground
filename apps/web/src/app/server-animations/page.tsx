export default function ServerAnimationsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Server Component Animations
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CSS Animations */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">CSS Animations</h2>

            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-lg animate-bounce"></div>
              <div className="w-16 h-16 bg-secondary rounded-lg animate-pulse"></div>
              <div className="w-16 h-16 bg-accent rounded-lg animate-spin"></div>
            </div>
          </div>

          {/* CSS Hover Effects */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">CSS Hover Effects</h2>

            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-lg hover:scale-150 hover:rotate-180 transition-all duration-500 cursor-pointer"></div>
              <div className="w-16 h-16 bg-secondary rounded-lg hover:bg-red-500 hover:rounded-full transition-all duration-300 cursor-pointer"></div>
              <div className="w-16 h-16 bg-accent rounded-lg hover:shadow-2xl hover:shadow-primary/50 transition-all duration-500 cursor-pointer"></div>
            </div>
          </div>
        </div>

        {/* Custom CSS Animations */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Custom CSS Animations</h2>

          <div className="grid grid-cols-3 gap-4">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg animate-pulse"></div>
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg animate-bounce"></div>
            <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg animate-spin"></div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">
            ✅ Server Component può:
          </h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Animazioni CSS pure (animate-bounce, animate-pulse)</li>
            <li>• Transizioni CSS (:hover, :focus)</li>
            <li>• Keyframes CSS personalizzati</li>
            <li>• Gradients e effetti visivi</li>
          </ul>
        </div>

        <div className="mt-4 p-4 bg-red-50 rounded-lg">
          <h3 className="font-semibold text-red-800 mb-2">
            ❌ Server Component NON può:
          </h3>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Animazioni JavaScript controllate</li>
            <li>• useState per gestire stati di animazione</li>
            <li>• useEffect per trigger di animazioni</li>
            <li>• Interattività complessa</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
