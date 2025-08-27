import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Loading } from '@/components/ui/loading'
import { withCache } from '@/utils/cache'

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  inStock: boolean
  image: string
}

// Simulate API call with caching
const fetchProducts = withCache(
  async (): Promise<Product[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports']
    const products: Product[] = []
    
    for (let i = 1; i <= 12; i++) {
      products.push({
        id: `product-${i}`,
        name: `Product ${i}`,
        description: `This is a detailed description for Product ${i}. It showcases the amazing features and benefits.`,
        price: Math.floor(Math.random() * 500) + 10,
        category: categories[Math.floor(Math.random() * categories.length)],
        inStock: Math.random() > 0.2,
        image: `https://picsum.photos/300/200?random=${i}`,
      })
    }
    
    return products
  },
  () => 'products-list',
  3 * 60 * 1000 // 3 minutes cache
)

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const productsData = await fetchProducts()
      setProducts(productsData)
    } catch (err) {
      setError('Failed to load products')
      console.error('Products error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  if (loading) {
    return <Loading size="lg" text="Loading products..." />
  }

  if (error) {
    return (
      <div className="text-center space-y-4">
        <p className="text-destructive">{error}</p>
        <Button onClick={loadProducts}>Retry</Button>
      </div>
    )
  }

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">
            Browse our collection of products with advanced filtering
          </p>
        </div>
        <Button onClick={loadProducts} variant="outline">
          Refresh
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="card-hover overflow-hidden">
            <div className="aspect-video bg-muted relative overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover w-full h-full transition-transform hover:scale-105"
                loading="lazy"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white font-semibold">Out of Stock</span>
                </div>
              )}
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <div className="text-sm text-muted-foreground">{product.category}</div>
                </div>
                <div className="text-lg font-bold text-primary">
                  {formatCurrency(product.price)}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                {product.description}
              </CardDescription>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-sm text-muted-foreground">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                <Button size="sm" disabled={!product.inStock}>
                  {product.inStock ? 'Add to Cart' : 'Unavailable'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found in this category.</p>
        </div>
      )}
    </div>
  )
}
