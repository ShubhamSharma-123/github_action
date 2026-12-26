import {useFetch} from './hook/useFetch'
function App() {
const products = useFetch('https://dummyjson.com/products')
function debouceSearch<T extends (...args: any[]) => void>(
  fun: T,
  delay: number
) {
let timer: ReturnType<typeof setTimeout>;
return (...args:Parameters<T>)=>{
  clearTimeout(timer)
  timer = setTimeout(()=>{
    fun(...args)
  },delay)
}
}
function print(...args: any){
  console.log(args);
}
const debounce =  debouceSearch(print, 2000)
setTimeout(()=> {debounce('a')},0)
setTimeout(()=> {debounce('abc', 'd')},4000)
// debounce('shubham', 'sharma')
// debounce('xyz')


  return (
    <>
    <input type="text" style={{position:'sticky', top:"10px" ,width:'200px', marginBottom:'20px'}}/>
    <section style={{display: "grid", gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px'}}>
      {products.map((el)=> <div style={{width:'350px', border:'2px solid black'}}>
        <h2>{el.title}</h2>
        <img src={el.thumbnail} alt="product image" />
      </div>)}
    </section>
    </>
  )
}

export default App