import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Pagination, Spinner } from "flowbite-react";
import CardList from "../components/CardList";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";


export default function CategoryProducts() {
    // mengambil path dinamis nama path dinamis disimpan di {}
    const { categoryId } = useParams();
    const [category, setCategory] = useState({});
    const [products, setProducts] = useState([]); //array soalnya lebih dari 1 data
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const onPageChange = (page) => {
         setCurrentPage(page);
        //  refresh data di paginationnya
        getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=4" + "&offset=" + currentPage);
    };

    function updateSearchValue(value) {
        // simpan value dari props updateSearchVlaue dari filtercomp ke state 
        setSearch(value);
        getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&title=" + search);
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

    async function getCategory() {
        const url = "https://api.escuelajs.co/api/v1/categories/" + categoryId;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            // isi state setCategoryProducts dengan data dari api (result)
            setCategory(result);
        } catch (error) {
            console.error(error.message);
        }
    }

    async function getCategoryProducts(url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=4" + "&offset=" + currentPage) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            // isi state setCategoryProducts dengan data dari api (result)
            setProducts(result);
            setLoading(false);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getCategory();
        getCategoryProducts();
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
            <h1 className="text-3-l font-bold m-10">Produk Kategori {category.name}</h1>
            <FilterComp updateSearchValue={updateSearchValue} sortProduct={sortProduct}/>
            <CardList data={products} type={"products"} />
            <PaginationComp currentPage={currentPage} onPageChange={onPageChange} />
        </>
    )
}