import React, { Children, createContext, useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'

 export const AdminContext = createContext()

export default function Context({children}) {

    const [showprofile, setprofile]=useState({})

    useEffect(()=>{
        axios.get(`${import.meta.env.VITE_API_URL}view-profile`,
            { 
              headers:{
                "Auth":`Bearer ${Cookies.get("token")}`
              }
            }
        )
        .then(res=>setprofile(res.data.data))
        .catch(err=>console.log(err))
    },[])
    // console.log(showprofile)
  return (

    <AdminContext.Provider value={{showprofile}}>
        {children}
    </AdminContext.Provider>

  )

}
