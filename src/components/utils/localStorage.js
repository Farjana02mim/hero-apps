import { toast } from "react-toastify"

// Wishlist get
export const loadWishlist = () => {
  try {
    const data = localStorage.getItem('wishlist')
    return data ? JSON.parse(data) : []
  } catch (err) {
    console.log(err)
    return []
  }
}

// Wishlist save (add app)
export const installedList = app => {
  const wishlist = loadWishlist()

  try {
    const isDuplicate = wishlist.some(a => a.id === app.id)
    if (isDuplicate) return alert('Already added in wishlist')
    const updatedWishlist = [...wishlist, app]
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))

    // Save installed state separately
    const installed = loadInstalled()
    if (!installed.some(a => a.id === app.id)) {
      const updatedInstalled = [...installed, app]
      localStorage.setItem('installedApps', JSON.stringify(updatedInstalled))
    }
  } catch (err) {
    console.log(err)
  }
}

// Wishlist remove (uninstall)
export const uninstalledFromWishlist = id => {
  const wishlist = loadWishlist()
  try {
    const updatedWishlist = wishlist.filter(p => p.id !== id)
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))

    // Remove from installed
    
    toast.success("Uninstalled Successfully!")
    const installed = loadInstalled()
    const updatedInstalled = installed.filter(a => a.id !== id)
    localStorage.setItem('installedApps', JSON.stringify(updatedInstalled))
  } catch (err) {
    console.log(err)
  }
}

// Installed apps get
export const loadInstalled = () => {
  try {
    const data = localStorage.getItem('installedApps')
    return data ? JSON.parse(data) : []
  } catch (err) {
    console.log(err)
    return []
  }
}
