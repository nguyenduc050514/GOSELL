import ProductItem from "../Card/ProductItem";
import { type Product } from "./FeatureSection";
type Props = {
   products: Product[];
};
const ProductList = ({ products }: Props) => {
   return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
         {products.map((product: Product) => (
            <ProductItem key={product.id} product={product} />
         ))}
      </div>
   );
};
export default ProductList;
