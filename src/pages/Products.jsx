import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import CardList from "../components/CardList";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";


export default function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading,setLoading] = useState(true);  
    const [currentPage, setCurrentPage] = useState(1);


    const onPageChange = (page) => { 
         setCurrentPage(page);
        //  refresh data di paginationnya
        getDataProducts("https://api.escuelajs.co/api/v1/products/?" + "limit=4" + "&offset=" + currentPage);
    };

    function updateSearchValue(value) {
        // simpan value dari props updateSearchVlaue dari filtercomp ke state 
        setSearch(value);
        getDataProducts("https://api.escuelajs.co/api/v1/products/?" + "title=" + search  + "&limit=4" + "&offset=");
    }

    function sortProduct (type) {
        // copy data dari state untuk diproses pengurutan fungsi js 
        const newProducts = [...products];
        if (type == "harga termurah") {
            // fungsi js untuk mengurutkan nilai number : .sort(-)
            newProducts.sort((a,b) => a.price - b.price);
        } else if(type == "harga termahal") {
            newProducts.sort((a,b) => b.price - a.price);
        } else if(type == "alfabet a-z") {
            // mengurutkan string : localeCompare 
            newProducts.sort((a,b) => a.title.localeCompare(b.title));
        } else if(type == "alfabet z-a") {
            // mengurutkan string : localeCompare 
            newProducts.sort((a,b) => b.title.localeCompare(a.title));
        }
        // simpan hasil pengurutan ke state
        setProducts(newProducts);
    }

    async function getDataProducts(url = "https://api.escuelajs.co/api/v1/products/?" + "limit=4" + "&offset=" + currentPage) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state setCategoryProducts dengan data dari api (result)
      setProducts(result);
      // mengganti loading state menjadi false untuk menghilangkan spinner
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(()=> {
      getDataProducts();
    }, []);

    if (loading == true) { 
      return (
        < div className="block mx-auto mt-50 w-70">
          <Spinner /> Sedang memuat data...
        </div>
      );
    }

    return (
        <>
        <h1 className="font-bold text-2xl m-15">Daftar Lengkap Produk</h1>
        <FilterComp updateSearchValue={updateSearchValue} sortProduct={sortProduct}/>
        <CardList data={products} type={"products"} />
        <PaginationComp currentPage={currentPage} onPageChange={onPageChange} />
        </>
    )
}