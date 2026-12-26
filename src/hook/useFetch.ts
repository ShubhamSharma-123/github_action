import { useEffect, useState } from "react"

export function useFetch(url: string){
const [product, setProduct] = useState([])
useEffect(()=>{
    const controller = new AbortController()
    async function name() {
       try {
         const res = await fetch(url,
            {
                signal: controller.signal
            }
         )
         const data = await res.json()
         setProduct(data.products)
         if(data.products.length==0){
            throw new Error('Something went wrong')
         }
      } catch (error: any) {
        if(error.name == 'AbortError'){
            console.log('This is AbortError', error)
        }
        else{
            console.log(error)
        }
       }
    }
    name()
    return ()=> controller.abort()
},[url])
return product;
}
