import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/product"; 

export default function Products() {
  const [productList, setProductList] = useState([]); 

  useEffect(() => {
    async function fetchProducts() {
      const data = await getProducts(); 
      setProductList(data); 
    }

    fetchProducts();
  }, []);

  return (
    <div className="space-y-4 px-2 sm:px-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Products</h1>
          <p className="text-sm text-slate-600">Manage your product catalog</p>
        </div>

        <Link
          to="/products/new"
          className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          + Add product
        </Link>
      </div>

      <div className="space-y-3">
        {productList.slice(0,12).map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            className="flex flex-row md:flex-col items-start md:items-start rounded-2xl border bg-white p-4 hover:shadow-sm transition gap-4"
          >
            {/* Image */}
            <div className="flex-shrink-0 w-32 md:w-full">
              <img
                src={p.images?.[0] ?? "https://placehold.co/600x400"}
                alt={p.title}
                className="w-full aspect-[3/1.5] rounded-lg object-cover"
                loading="lazy"
              />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium line-clamp-1">{p.title}</div>
                  <div className="text-sm text-slate-600 line-clamp-1">
                    {p.category?.name}
                  </div>
                </div>
                <div className="shrink-0 font-semibold">${p.price}</div>
              </div>

              <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                {p.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
