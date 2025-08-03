"use client"

import { useUserStore } from "../store/user.store"

const Header = () => {
    const {name, credits } = useUserStore()
  return (
    <div className="sm:flex justify-between items-center">
        <h1 className="text-3xl font-bold text-center">Hairbook - Encuentra tu salón</h1>
        <div className="flex justify-end gap-x-2">
            <p>{name}</p>
            <p>Creditos: ${credits}</p>
        </div>
    </div>
  )
}

export default Header