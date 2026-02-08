import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumb from '../components/BreadCrumb';
import { useAuth } from '../context/AuthContext';
import { useApplication } from '../context/application/ApplicationContext';
import { useProductReview } from '../hooks/useProductReview';
import { useSubmitReview } from '../hooks/useSubmitReview';

const Product = () => {
  const { user } = useAuth();
  const { userproducts, productLoading, capitalizedText, navigate, addToCartHandler, removeToCartHandler, cart } = useApplication();
  const { sellername, id } = useParams();
  const mutation = useSubmitReview();

  // Ratings and Reviews
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");

  const product = useMemo(() => {
    if (!userproducts || !userproducts.length) return null;
    const seller = userproducts.find(
      (s) => s.sellerName === capitalizedText(sellername)
    );
    if (!seller || !seller.products) return null;
    return (
      seller.products.find(
        (p) => p.name === capitalizedText(id)
      ) || null
    );
  }, [userproducts, sellername, id]);

  const productId = product?.productId;

  const { data: ratings, isLoading } = useProductReview(productId, {
    enabled: !!productId,
  })

  const handlerReviews = async (productId, ratingLocal, reviewLocal) => {
    mutation.mutate({ productId: productId, rating: ratingLocal, review: reviewLocal });
    setRating(0)
    setHover(0)
    setReview("");
  }

  if (productLoading || !product)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-950">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-500"></div>
      </div>
    );

  const averageRating = (ratings?.reduce((sum, i) => sum + i.rating, 0) / ratings?.length).toFixed(1);
  const cartQuantity = cart ? cart[product?.sellerId]?.find(item => item.productId === product.productId)?.quantity : 0;


  return (
    <div className="fixed top-0 right-0 left-0 bottom-0 overflow-y-auto bg-gray-50 dark:bg-gray-950 pr-10 pl-9 py-6 pt-20 sm:pt-24">

      <Breadcrumb />

      <div className="max-w-6xl mx-auto mt-5 grid md:grid-cols-2 gap-8 items-center">
        <div className="flex justify-center ">
          <img
            src={product.images}
            alt={product.name}
            className="rounded-2xl w-full max-w-md bg-green-100 dark:bg-gray-950 border-2 border-gray-500 dark:border-gray-800 p-4 object-contain"
          />
        </div>

        <div className='px-5 pb-5'>
          <h1 className="text-4xl text-rose-500 uppercase tracking-widest">
            {product.name}
          </h1>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {product.category}
          </p>

          <div className="flex items-center space-x-3 mb-4">
            <p className="text-2xl font-semibold text-amber-600">
              ₹{product.offerPrice}
            </p>
            <p className="relative text-lg text-gray-400">
              ₹{product.price || "--"}
              <span className="absolute top-0 left-[50%] w-px h-full bg-green-700 dark:bg-green-100 rotate-45"></span></p>
            <span className="bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-200 px-2 py-1 text-xs rounded-full">
              Save ₹{product.price - product.offerPrice}
            </span>
          </div>

          {isLoading ?
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-500"></div>
            :
            <div className="flex items-center space-x-2 mb-4">
              {ratings ? (
                <>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={`${i < averageRating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300 dark:text-gray-400"
                          }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {averageRating === "NaN" ? 0 : averageRating} / 5
                  </p>
                  <span className="text-xs text-gray-400">({ratings?.length} reviews)</span>
                </>
              ) : (
                <p className="text-green-400 border border-green-100 dark:border-green-700 px-3 py-0.5 rounded-full  text-sm">No ratings yet</p>
              )}
            </div>
          }


          <div className="text-left">

            <h2 className='text-lg text-green-400'>Qualities</h2>
            <div className="text-gray-600 dark:text-gray-300 grid grid-cols-2 leading-relaxed mb-4">
              {product.description.split(",").map((des, index) => <p key={index}>{index + 1}. {des}</p>)}
            </div>
          </div>


          <div className="grid grid-cols-2 gap-y-2 text-left  text-gray-700 dark:text-green-100  mb-6">
            <p>
              <span className="font-medium text-green-300">Weight :</span> {product.weight}
            </p>
            <p>
              <span className="font-medium text-green-300">Tax :</span> {product.tax}%
            </p>
            <p>
              <span className="font-medium text-green-300">Stock :</span> {product.stockCount} * {product.weight}
            </p>
            <p>
              <span className="capitalize font-medium text-green-300">Seller Name :</span>{" "}
              {sellername}
            </p>
          </div>

          <div className="flex flex-col justify-center space-y-1">
            {

              product.stockCount > 0 ?
                cartQuantity > 0 ?
                  <div className='flex justify-between items-center'>
                    <button disabled={cartQuantity > product.stockCount} className={`${cartQuantity > product.stockCount ? "cursor-not-allowed bg-red-600 hover:bg-red-700" : " cursor-pointer bg-green-600 hover:bg-green-700"}  flex-1  block text-white px-6 py-3 rounded-lg font-medium shadow transition active:scale-95`} onClick={() => addToCartHandler(product?.productId, product?.sellerId)}>
                      Add
                    </button>
                    <p className='flex-1 text-center text-xl lg:text-3xl text-green-500 dark:text-white'>{cartQuantity}</p>
                    <button className="cursor-pointer flex-1 bg-green-600 hover:bg-green-700 block text-white px-6 py-3 rounded-lg font-medium shadow transition active:scale-95" onClick={() => removeToCartHandler(product?.productId, product?.sellerId)}>

                      Remove
                    </button>
                  </div> :

                  <button className="cursor-pointer bg-green-600 hover:bg-green-700 block text-white px-6 py-3 rounded-lg font-medium shadow transition" onClick={() => addToCartHandler(product?.productId, product?.sellerId)}>

                    Add to Cart
                  </button>
                :
                <div className='bg-red-800 text-white py-2 w-full rounded-lg'>
                  <p>Product Out of Stock</p>
                </div>
            }

            <button
              onClick={() => navigate(`/products/${sellername}`)}
              className="border border-green-100 dark:border-green-700  text-green-600 dark:text-green-400 px-6 py-2 rounded-lg font-medium shadow transition cursor-pointer"
            >
              View all products by <span className='capitalize'>{sellername}</span>
            </button>
          </div>
        </div>

      </div>

      <div className=" mt-12 rounded-xl shadow p-6">
        <h2 className="text-2xl text-left mb-4 text-green-800 dark:text-green-400">
          Customer Reviews
        </h2>

        {user ? (
          <form onSubmit={(e) => {
            e.preventDefault();
            handlerReviews(product.productId, rating, review);
          }} className="mb-8">

            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={26}
                  className={`cursor-pointer transition ${i < (hover || rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300 dark:text-green-300"
                    }`}
                  onClick={() => setRating(i + 1)}
                  onMouseEnter={() => setHover(i + 1)}
                  onMouseLeave={() => setHover(rating)}
                />
              ))}
            </div>

            <textarea
              value={review}
              onInput={(e) => setReview(e.target.value)}
              placeholder="Write your review..."
              className="w-full h-24 p-3 rounded-lg border border-gray-300 dark:border-green-700 bg-gray-50 dark:bg-green-800/50 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 dark:text-gray-100"
            ></textarea>

            <button
              type="submit"
              disabled={mutation.isLoading}
              className={`mt-4 ${mutation.isLoading ? "bg-rose-600 hover:bg-rose-700" : "bg-green-600 hover:bg-green-700"} text-white px-6 py-2 cursor-pointer rounded-lg shadow transition`}
            >
              {mutation.isLoading ? "Please wait..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">
            Please{" "}
            <Link
              to="/auth/login"
              className="text-green-600 dark:text-green-400 hover:underline"
            >
              login
            </Link>{" "}
            to write a review.
          </p>
        )}
        <div className="space-y-2 mt-6">
          <h2 className='text-left text-green-500 text-xl'>All Reviews</h2>
          {ratings?.length > 0 ? (
            ratings.map((r, index) => (
              <div
                key={index}
                className="border border-gray-200 dark:border-gray-800 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    {r.name}
                  </p>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${i < r.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300 dark:text-gray-600"
                          }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {r.review}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(r.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="border py-8 text-lg rounded-lg border-green-500/50 text-gray-500 dark:text-gray-400">
              No reviews yet. Be the first to write one!
            </motion.div>
          )}
        </div>
      </div>



    </div >
  )
}

export default Product