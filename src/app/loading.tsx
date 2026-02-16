'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

// Optional: Configure style
NProgress.configure({ showSpinner: false, speed: 500, easing: 'ease' })

const RouteProgress = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    NProgress.start()
    const timeout = setTimeout(() => {
      NProgress.done()
    }, 100) // small delay to smooth out fast transitions

    return () => clearTimeout(timeout)
  }, [pathname, searchParams]) // triggers on path or query change

  return null
}

export default RouteProgress










// import React from 'react';

// const Loading = () => {
//   return (
//     <div className="flex h-screen items-center justify-center bg-white">
//       <div className="loader">
//         <div className="circle" />
//         <div className="circle" />
//         <div className="circle" />
//         <div className="circle" />
//       </div>
//     </div>
//   );
// };

// export default Loading;
